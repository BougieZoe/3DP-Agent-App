// Local printability subset — runs fully offline, no network, no API key.
// Scope (honest): STL parse (binary+ASCII), bbox, signed volume, surface
// area, degenerate triangles, edge-manifold / watertight check, shell count
// (vertex-welded connected components), downward overhang area fraction,
// mean-thickness proxy (2V/A, UNVALIDATED as a wall-thickness measure).
// This is NOT the hosted 3DP-Agent engine: no slicer, no calibrated wall
// measurement, no support simulation. Verdicts here are a local first gate:
// PASS = no local defect found within this scope, BLOCKED = measured local
// defect, ABSTAIN = evidence insufficient / ambiguous locally.
export function parseStl(buf) {
  const tris = [];
  const isAscii = buf.length >= 5 && buf.subarray(0, 5).toString("ascii") === "solid" &&
    buf.includes(Buffer.from("facet"));
  // Binary STL can also start with "solid"; trust size equation first.
  if (buf.length >= 84) {
    const n = buf.readUInt32LE(80);
    if (84 + n * 50 === buf.length && n > 0) {
      for (let i = 0; i < n; i++) {
        const o = 84 + i * 50;
        const v = [];
        for (let k = 0; k < 3; k++) {
          v.push([buf.readFloatLE(o + 12 + k * 12), buf.readFloatLE(o + 16 + k * 12), buf.readFloatLE(o + 20 + k * 12)]);
        }
        tris.push(v);
      }
      return { triangles: tris, format: "binary" };
    }
  }
  if (isAscii) {
    const text = buf.toString("utf8");
    const verts = [...text.matchAll(/vertex\s+([-\d.eE+]+)\s+([-\d.eE+]+)\s+([-\d.eE+]+)/g)]
      .map((m) => [parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3])]);
    for (let i = 0; i + 2 < verts.length; i += 3) tris.push([verts[i], verts[i + 1], verts[i + 2]]);
    return { triangles: tris, format: "ascii" };
  }
  return { triangles: tris, format: "unknown" };
}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = (a) => Math.hypot(a[0], a[1], a[2]);

export function analyzeLocal(buf, opts = {}) {
  const { triangles, format } = parseStl(buf);
  const reasons = [], conditions = [], unknowns = [];
  if (!triangles.length) {
    return { verdict: "ABSTAIN", scope: "local-subset", format, reasons: ["no triangles parsed; not a readable STL"], evidence: {} };
  }
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  let volume6 = 0, area = 0, degenerate = 0, overhangArea = 0;
  const edgeCount = new Map();
  const vertId = new Map(); const parent = [];
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const union = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) parent[ra] = rb; };
  const minZ = Math.min(...triangles.flatMap(t=>t.map(v=>v[2])));
  const key = (v) => v.map((c) => Math.round(c * 1e4)).join(",");
  for (const [a, b, c] of triangles) {
    for (const v of [a, b, c]) for (let i = 0; i < 3; i++) {
      if (v[i] < min[i]) min[i] = v[i]; if (v[i] > max[i]) max[i] = v[i];
    }
    volume6 += dot(a, cross(b, c));
    const n = cross(sub(b, a), sub(c, a)); const nl = len(n);
    const triArea = nl / 2; area += triArea;
    if (nl < 1e-12) degenerate++;
    else if (n[2] / nl < -Math.SQRT1_2 && Math.min(a[2],b[2],c[2]) > minZ + 1e-6) overhangArea += triArea; // downward >45deg, excluding bed-contact face
    const ids = [a, b, c].map((v) => {
      const k = key(v);
      if (!vertId.has(k)) { vertId.set(k, parent.length); parent.push(parent.length); }
      return vertId.get(k);
    });
    union(ids[0], ids[1]); union(ids[1], ids[2]);
    for (const [p, q] of [[ids[0], ids[1]], [ids[1], ids[2]], [ids[2], ids[0]]]) {
      const ek = p < q ? `${p}_${q}` : `${q}_${p}`;
      edgeCount.set(ek, (edgeCount.get(ek) || 0) + 1);
    }
  }
  const volume = volume6 / 6;
  const dims = max.map((v, i) => +(v - min[i]).toFixed(3));
  let boundaryEdges = 0, nonManifoldEdges = 0;
  for (const cnt of edgeCount.values()) { if (cnt === 1) boundaryEdges++; else if (cnt > 2) nonManifoldEdges++; }
  const shells = new Set([...vertId.values()].map(find)).size;
  const overhangFraction = area > 0 ? +(overhangArea / area).toFixed(4) : 0;
  const meanThicknessProxy = area > 0 ? +(2 * Math.abs(volume) / area).toFixed(3) : 0;

  if (degenerate > 0) conditions.push(`${degenerate} degenerate triangle(s)`);
  if (boundaryEdges > 0) reasons.push(`not watertight: ${boundaryEdges} boundary edge(s)`);
  if (nonManifoldEdges > 0) reasons.push(`non-manifold: ${nonManifoldEdges} edge(s) shared by >2 triangles`);
  if (volume < 0) reasons.push("inward-facing winding (signed volume < 0)");
  if (Math.abs(volume) < 1e-9) unknowns.push("near-zero enclosed volume; solid vs surface ambiguous locally");
  if (shells > 1) conditions.push(`${shells} disconnected shells; floating parts need support/assembly check (hosted engine)`);
  if (overhangFraction > 0.05) conditions.push(`downward overhang area fraction ${overhangFraction} (>45deg); support likely needed, feasibility not checked locally`);
  const minDim = Math.min(...dims);
  if (minDim > 0 && minDim < 0.8) conditions.push(`smallest bbox dimension ${minDim}mm; thin-feature risk, calibrated wall check needs hosted engine`);
  if (!opts.unit_declared) unknowns.push("unit not declared; dimensions assumed mm (STL carries no unit)");

  // Evidence validity first: a measured defect blocks even with unknowns;
  // unknowns alone abstain only when they change the gate (zero volume).
  let verdict = "PASS";
  if (reasons.length) verdict = "BLOCKED";
  else if (Math.abs(volume) < 1e-9) verdict = "ABSTAIN";
  return {
    verdict, scope: "local-subset (offline; not the hosted engine, no slicer/support simulation)",
    format, reasons, conditions, unknowns,
    evidence: {
      triangles: triangles.length, bbox_mm_assumed: dims,
      signed_volume_mm3_assumed: +volume.toFixed(3), surface_area_mm2_assumed: +area.toFixed(3),
      degenerate_triangles: degenerate, boundary_edges: boundaryEdges,
      non_manifold_edges: nonManifoldEdges, shells,
      overhang_area_fraction: overhangFraction,
      mean_thickness_proxy_mm_unvalidated: meanThicknessProxy,
    },
    hosted_engine: "analyze_printability runs the full hosted judgment (calibrated gates, outcome loop)",
  };
}
