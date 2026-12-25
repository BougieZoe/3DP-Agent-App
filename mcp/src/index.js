#!/usr/bin/env node
/**
 * 3dp-agent-mcp — MCP server for 3DP Agent.
 *
 * Exposes 3DP Agent printability analysis (https://3dp-agent.vercel.app)
 * to MCP clients over stdio. Know before you print: a measured verdict
 * (BLOCKED / REVIEW / PASS), the reasons in millimetres and face counts,
 * and the cheapest fix — before the first layer.
 *
 * Environment:
 *   THREEDP_AGENT_BASE_URL  API base URL (default https://3dp-agent.vercel.app)
 *   THREEDP_AGENT_API_KEY   Optional bearer token sent as Authorization.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const BASE_URL = (process.env.THREEDP_AGENT_BASE_URL || "https://3dp-agent.vercel.app").replace(/\/$/, "");
const API_KEY = process.env.THREEDP_AGENT_API_KEY || "";
const TIMEOUT_MS = 120_000;

async function callApi(path, { method = "GET", body } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      method,
      signal: controller.signal,
      headers: {
        "content-type": "application/json",
        accept: "application/json",
        ...(API_KEY ? { authorization: `Bearer ${API_KEY}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { raw: text.slice(0, 4000) }; }
    return { ok: res.ok, status: res.status, data };
  } finally {
    clearTimeout(timer);
  }
}

function result(payload, isError = false) {
  return {
    isError,
    content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
  };
}

function apiError(tool, res) {
  return result({
    tool,
    ok: false,
    status: res.status,
    error: "3DP Agent API did not return a successful response.",
    detail: res.data,
    web_app: BASE_URL,
    hint: "Check printability_health, verify THREEDP_AGENT_BASE_URL, or run the analysis in the web app.",
  }, true);
}

const modelInput = {
  model_url: z.string().url().optional().describe("Public URL of an STL, STEP or 3MF model. Provide this or content_base64."),
  content_base64: z.string().optional().describe("Base64-encoded STL, STEP or 3MF file contents. Provide this or model_url."),
  file_name: z.string().optional().describe("Original file name, e.g. bracket.stl. Helps format detection."),
  material: z.string().optional().describe("Material, e.g. PLA, PETG, ABS, resin."),
  process: z.enum(["FDM", "SLA", "SLS", "MJF"]).optional().describe("Printing process. Defaults to the service default (FDM)."),
};

function requireModel(args) {
  if (!args.model_url && !args.content_base64) {
    return result({ ok: false, error: "Provide either model_url or content_base64." }, true);
  }
  return null;
}

const server = new McpServer({ name: "3dp-agent-mcp", version: "0.1.0" });

server.tool(
  "printability_health",
  "Check whether the 3DP Agent service (https://3dp-agent.vercel.app) is reachable and report its health/capabilities.",
  {},
  async () => {
    try {
      let res = await callApi("/health/detailed");
      if (res.status === 404) res = await callApi("/");
      return result({ tool: "printability_health", base_url: BASE_URL, ok: res.ok, status: res.status, health: res.data }, !res.ok);
    } catch (err) {
      return result({ tool: "printability_health", base_url: BASE_URL, ok: false, error: String(err?.message || err) }, true);
    }
  },
);

server.tool(
  "analyze_printability",
  "Analyze a 3D model (STL/STEP/3MF by URL or base64) for printability: verdict (BLOCKED/REVIEW/PASS), measured reasons such as min wall thickness, overhang faces, boundary/non-manifold edges and flipped normals, plus the cheapest fix for each issue.",
  {
    ...modelInput,
    min_wall_mm: z.number().positive().optional().describe("Minimum acceptable wall thickness in millimetres."),
    nozzle_mm: z.number().positive().optional().describe("Nozzle diameter in millimetres, e.g. 0.4."),
  },
  async (args) => {
    const missing = requireModel(args);
    if (missing) return missing;
    try {
      const res = await callApi("/api/mesh/process", {
        method: "POST",
        body: { operation: "analyze", ...args },
      });
      if (!res.ok) return apiError("analyze_printability", res);
      return result({ tool: "analyze_printability", ok: true, base_url: BASE_URL, analysis: res.data });
    } catch (err) {
      return result({ tool: "analyze_printability", ok: false, error: String(err?.message || err), web_app: BASE_URL }, true);
    }
  },
);

server.tool(
  "repair_model",
  "Repair a 3D model (STL/STEP/3MF by URL or base64): close an open shell, fix flipped normals / non-manifold edges, optionally thicken thin walls to a target, then re-measure so the fix is proven, not promised. Returns the repaired model reference and before/after measurements from the service.",
  {
    ...modelInput,
    close_shell: z.boolean().optional().describe("Seal boundary edges / make the shell watertight."),
    fix_normals: z.boolean().optional().describe("Fix flipped face normals."),
    target_wall_mm: z.number().positive().optional().describe("Thicken walls to at least this thickness in millimetres, e.g. 0.8."),
    decimate_ratio: z.number().min(0).max(1).optional().describe("Optional triangle reduction ratio between 0 and 1."),
  },
  async (args) => {
    const missing = requireModel(args);
    if (missing) return missing;
    try {
      const res = await callApi("/api/mesh/process", {
        method: "POST",
        body: { operation: "repair", ...args },
      });
      if (!res.ok) return apiError("repair_model", res);
      return result({ tool: "repair_model", ok: true, base_url: BASE_URL, repair: res.data });
    } catch (err) {
      return result({ tool: "repair_model", ok: false, error: String(err?.message || err), web_app: BASE_URL }, true);
    }
  },
);

const transport = new StdioServerTransport();
await server.connect(transport);
