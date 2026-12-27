#!/usr/bin/env node
/**
 * 3dp-agent-mcp — MCP server for 3DP-Agent printability judgment.
 * Thin honest wrapper over production endpoints:
 *   POST /api/analyze        quick synchronous verdict (stl_base64)
 *   POST /v1/printability/uploads + /v1/printability  job flow
 *   POST /v1/repairs         repair/thicken/orient jobs
 *   GET  /api/analyze/health
 * Env: OFFICE_API_BASE (default https://3dp-agent.vercel.app),
 *      OFFICE_API_TOKEN (optional bearer for metered jobs),
 *      OFFICE_TENANT_ID / OFFICE_WORKSPACE_ID (default "local")
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { readFile } from "node:fs/promises";
import { analyzeLocal } from "./local.js";

const BASE = (process.env.OFFICE_API_BASE || "https://3dp-agent.vercel.app").replace(/\/$/, "");
const TOKEN = process.env.OFFICE_API_TOKEN;
const TENANT = process.env.OFFICE_TENANT_ID || "local";
const WORKSPACE = process.env.OFFICE_WORKSPACE_ID || "local";

async function request(path, init = {}) {
  const headers = { ...(init.headers || {}) };
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;
  const res = await fetch(`${BASE}${path}`, { ...init, headers });
  const text = await res.text();
  let body = text;
  try { body = JSON.parse(text); } catch {}
  if (!res.ok) throw new Error(`${init.method || "GET"} ${path} -> ${res.status}: ${text.slice(0, 300)}`);
  return body;
}

async function poll(kind, jobId, timeoutMs = 120000) {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const job = await request(`/v1/${kind}/${encodeURIComponent(jobId)}`);
    if (["succeeded", "failed", "cancelled"].includes(job.status)) return job;
    if (Date.now() >= deadline) return { ...job, _poll_note: "still running; poll again with job_id" };
    await new Promise((r) => setTimeout(r, 1000));
  }
}

async function toBase64(input) {
  if (input.stl_base64) return input.stl_base64;
  if (input.stl_path) return (await readFile(input.stl_path)).toString("base64");
  return undefined;
}

const server = new McpServer({ name: "3dp-agent", version: "0.2.0" });
const json = (v) => ({ content: [{ type: "text", text: JSON.stringify(v, null, 2) }] });
async function run(fn) {
  try { return json(await fn()); }
  catch (e) { return { content: [{ type: "text", text: `ERROR: ${e.message}` }], isError: true }; }
}

server.tool(
  "analyze_printability",
  "Judge whether an STL model will print successfully BEFORE printing. Returns PASS / BLOCKED / abstain verdict with measured evidence (wall thickness, overhangs, holes). Synthetic benchmark: 99/100, false PASS 0, 18 abstentions (DOI 10.5281/zenodo.25616684). Provide stl_path (local file) or stl_base64. quick=true (default) uses synchronous verdict; quick=false submits a job and polls.",
  {
    stl_path: z.string().optional(),
    stl_base64: z.string().optional(),
    file_name: z.string().optional(),
    process_family: z.enum(["fdm", "sla", "fgf", "sls", "slm", "mjf", "concrete", "eco"]).optional(),
    quick: z.boolean().optional(),
  },
  async (input) => run(async () => {
    const b64 = await toBase64(input);
    if (!b64) throw new Error("provide stl_path or stl_base64");
    if (input.quick !== false) {
      const result = await request("/api/analyze", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stlBase64: b64, fileName: input.file_name }),
      });
      return { mode: "quick", result };
    }
    const bytes = Buffer.from(b64.replace(/^data:[^;]*;base64,/, ""), "base64");
    const up = await request("/v1/printability/uploads", {
      method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: bytes,
    });
    const submitted = await request("/v1/printability", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tenant_id: TENANT, workspace_id: WORKSPACE,
        input: { asset_id: up.asset_id },
        options: input.process_family ? { process_family: input.process_family } : {},
      }),
    });
    const job = await poll("printability", submitted.job_id || submitted.id);
    return { mode: "job", asset_id: up.asset_id, job };
  }),
);


server.tool(
  "analyze_printability_local",
  "LOCAL offline printability first gate — runs entirely in this MCP server, no network, no API key. Parses STL (binary/ASCII) and measures bbox, signed volume, watertight/manifold edges, shells, degenerate triangles, downward overhang fraction. Returns PASS/BLOCKED/ABSTAIN with evidence and disclosed scope limits. This local subset is not the hosted engine (no slicer, calibrated wall, or support simulation); use analyze_printability for full hosted judgment.",
  {
    stl_path: z.string().optional(),
    stl_base64: z.string().optional(),
    unit_declared: z.boolean().optional(),
  },
  async (input) => run(async () => {
    const b64 = await toBase64(input);
    if (!b64) throw new Error("provide stl_path or stl_base64");
    const bytes = Buffer.from(b64.replace(/^data:[^;]*;base64,/, ""), "base64");
    return { mode: "local", result: analyzeLocal(bytes, { unit_declared: input.unit_declared }) };
  }),
);

server.tool(
  "repair_model",
  "Repair an uploaded asset (repair / thicken / orient) via /v1/repairs job. Needs asset_id from a job-mode analyze_printability call.",
  {
    asset_id: z.string().min(1),
    operations: z.array(z.enum(["repair", "thicken", "orient"])).min(1),
    thicken_delta_mm: z.number().min(0.02).max(2.0).optional(),
  },
  async (input) => run(async () => {
    const submitted = await request("/v1/repairs", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tenant_id: TENANT, workspace_id: WORKSPACE,
        input: { asset_id: input.asset_id },
        repair: { operations: input.operations, ...(input.thicken_delta_mm ? { thicken_delta_mm: input.thicken_delta_mm } : {}) },
      }),
    });
    return { job: await poll("repairs", submitted.job_id || submitted.id) };
  }),
);

server.tool(
  "printability_health",
  "Check the 3DP-Agent judgment engine health and benchmark reference.",
  {},
  async () => run(async () => ({
    base_url: BASE,
    local_subset: "available offline via analyze_printability_local",
    health: await request("/api/analyze/health").catch((e) => ({ unreachable: e.message })),
    benchmark_doi: "10.5281/zenodo.25616684",
    benchmark: "synthetic 99/100, false PASS 0, 18 abstentions",
  })),
);

server.tool(
  "report_outcome",
  "Report the real print outcome for a prior judgment_id (from analyze_printability). Closes the evidence loop: PASS printed_ok/printed_fail, BLOCKED not_printed_saved or printed anyway, ABSTAIN abstain_resolved_ok/fail. Hash-only, consent_public defaults false.",
  {
    judgment_id: z.string().uuid(),
    outcome: z.enum(["printed_ok","printed_fail","not_printed_saved","not_printed_other","abstain_resolved_ok","abstain_resolved_fail"]),
    failure_mode: z.string().optional(),
    saved_material_g: z.number().min(0).optional(),
    saved_time_min: z.number().min(0).optional(),
    consent_public: z.boolean().optional(),
  },
  async (input) => run(async () => request("/api/outcomes", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...input, source: "mcp", consent_public: input.consent_public ?? false }),
  })),
);

await server.connect(new StdioServerTransport());
