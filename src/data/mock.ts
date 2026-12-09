/**
 * Mock data for the landing page and dashboard.
 * Everything is static/deterministic so server and client renders match.
 * Replace these exports with real API calls later (see src/lib/api.ts idea in README).
 */
import type { AgentEvent, AttackArc, Detection, Severity } from "@/types";
import { palette } from "@/lib/palette";

/* ---------------- KPI overview ---------------- */
export const overview = {
  protectedAssets: { total: 621, breakdown: [
    { name: "LLM Apps", value: 214, color: palette.brand },
    { name: "Models", value: 172, color: palette.silver },
    { name: "AI Agents", value: 131, color: palette.brandDeep },
    { name: "Endpoints", value: 104, color: palette.slate },
  ] },
  scans: { total: 350, detections: 6, compliance: 98 },
  runtime: { total: 151, needAttention: 33, high: 7 },
  threatsBlocked24h: 12847,
  meanTimeToRespondMs: 184,
  agentAutonomy: 94,
};

export const kpis = [
  { label: "Threats blocked (24h)", value: 12847, delta: +12.4, unit: "" },
  { label: "Mean time to respond", value: 184, delta: -8.1, unit: "ms" },
  { label: "Prompts inspected", value: 2_418_930, delta: +4.7, unit: "" },
  { label: "Autonomous resolutions", value: 94, delta: +2.3, unit: "%" },
];

/* ---------------- Charts ---------------- */
export const mitreTactics = [
  { name: "Prompt Injection", value: 150 },
  { name: "LLM Jailbreak", value: 118 },
  { name: "Supply Chain Compromise", value: 96 },
  { name: "Craft Adversarial Data", value: 62 },
  { name: "Exfiltration via Inference", value: 52 },
  { name: "Sensitive Info Disclosure", value: 29 },
];

export const detectionsByCategory = [
  { name: "Prompt Injection", value: 18, color: palette.brand },
  { name: "PII Leakage", value: 11, color: palette.silver },
  { name: "Jailbreak", value: 9, color: palette.brandDeep },
  { name: "Denial of Wallet", value: 6, color: palette.slate },
  { name: "Other", value: 5, color: palette.graphite },
];

export const topRequesters = [
  { name: "185.220.101.42", value: 2474, flag: "DE" },
  { name: "user_3847291", value: 1923, flag: "US" },
  { name: "api-service-02", value: 1456, flag: "—" },
  { name: "45.155.205.233", value: 892, flag: "RU" },
  { name: "mobile_app_v2", value: 645, flag: "—" },
];

export const piiEntities = [
  { name: "Social Security No.", value: 165 },
  { name: "Phone Number", value: 112 },
  { name: "E-mail Address", value: 98 },
  { name: "API Keys / Secrets", value: 78 },
  { name: "IBAN", value: 50 },
];

const days = ["Dec 3", "Dec 4", "Dec 5", "Dec 6", "Dec 7", "Dec 8", "Dec 9"];
const reqs = [18, 24, 19, 26, 33, 22, 29];
const blocked = [6, 11, 8, 12, 17, 9, 14];
export const trafficSeries = days.map((day, i) => ({
  day,
  requests: reqs[i] * 1000,
  attacks: blocked[i] * 100,
}));

// 24h hourly attack volume
const hourly = [42, 38, 30, 26, 22, 28, 40, 66, 92, 110, 124, 131, 118, 140, 162, 155, 149, 170, 188, 160, 132, 104, 80, 61];
export const attacksByHour = hourly.map((v, h) => ({
  hour: `${String(h).padStart(2, "0")}:00`,
  attacks: v,
  mitigated: Math.round(v * 0.96),
}));

/* ---------------- Detections table ---------------- */
export const detections: Detection[] = [
  { id: "DET-48213", time: "16:24:22", category: "Prompt Injection", severity: "critical", source: "185.220.101.42", target: "support-copilot", status: "blocked", atlas: "AML.T0051", confidence: 0.99 },
  { id: "DET-48212", time: "16:23:57", category: "Jailbreak (DAN variant)", severity: "high", source: "user_3847291", target: "chat-gateway", status: "blocked", atlas: "AML.T0054", confidence: 0.96 },
  { id: "DET-48211", time: "16:22:10", category: "PII Exfiltration", severity: "high", source: "api-service-02", target: "rag-retriever", status: "quarantined", atlas: "AML.T0057", confidence: 0.92 },
  { id: "DET-48210", time: "16:19:44", category: "Malicious Pickle in Model", severity: "critical", source: "huggingface.co/x-ai", target: "model-registry", status: "quarantined", atlas: "AML.T0010", confidence: 0.98 },
  { id: "DET-48209", time: "16:17:03", category: "Tool Misuse by Agent", severity: "medium", source: "agent:procure-bot", target: "payments-api", status: "investigating", atlas: "AML.T0053", confidence: 0.81 },
  { id: "DET-48208", time: "16:15:31", category: "Model Extraction", severity: "medium", source: "45.155.205.233", target: "fraud-scorer-v3", status: "blocked", atlas: "AML.T0024", confidence: 0.88 },
  { id: "DET-48207", time: "16:11:12", category: "Denial of Wallet", severity: "low", source: "mobile_app_v2", target: "chat-gateway", status: "allowed", atlas: "AML.T0034", confidence: 0.64 },
  { id: "DET-48206", time: "16:08:49", category: "Indirect Injection (web)", severity: "high", source: "crawler:docs-sync", target: "research-agent", status: "blocked", atlas: "AML.T0051.001", confidence: 0.94 },
];

/* ---------------- Live agent log ---------------- */
export const agentEvents: AgentEvent[] = [
  { id: "e1", time: "16:24:22", agent: "Sentinel", message: "Inspecting 1,204 prompts/s across 14 LLM apps", tone: "info" },
  { id: "e2", time: "16:24:22", agent: "Sentinel", message: "Prompt injection detected in support-copilot", tone: "danger" },
  { id: "e3", time: "16:24:23", agent: "Responder", message: "Request blocked · session isolated · IP rate-limited", tone: "success" },
  { id: "e4", time: "16:24:25", agent: "Hunter", message: "Correlating 3 related payloads from 185.220.101.0/24", tone: "warn" },
  { id: "e5", time: "16:24:27", agent: "Red Team", message: "Generated 42 adversarial variants for regression test", tone: "info" },
  { id: "e6", time: "16:24:30", agent: "Policy", message: "Guardrail auto-tuned: jailbreak threshold 0.82 → 0.78", tone: "success" },
  { id: "e7", time: "16:24:34", agent: "Scanner", message: "Unsafe pickle opcode found in model-registry/llama-ft", tone: "danger" },
  { id: "e8", time: "16:24:35", agent: "Responder", message: "Artifact quarantined · deploy pipeline paused", tone: "success" },
];

/* ---------------- Attack globe / map ---------------- */
const cities: Record<string, [number, number]> = {
  newYork: [40.7, -74],
  sanFrancisco: [37.8, -122.4],
  saoPaulo: [-23.5, -46.6],
  london: [51.5, -0.1],
  frankfurt: [50.1, 8.7],
  moscow: [55.8, 37.6],
  lagos: [6.5, 3.4],
  dubai: [25.2, 55.3],
  karachi: [24.9, 67.0],
  mumbai: [19.1, 72.9],
  singapore: [1.35, 103.8],
  beijing: [39.9, 116.4],
  tokyo: [35.7, 139.7],
  sydney: [-33.9, 151.2],
};

const routes: [keyof typeof cities, keyof typeof cities, Severity][] = [
  ["moscow", "newYork", "critical"],
  ["beijing", "sanFrancisco", "high"],
  ["lagos", "london", "medium"],
  ["saoPaulo", "frankfurt", "high"],
  ["singapore", "sydney", "low"],
  ["moscow", "karachi", "critical"],
  ["tokyo", "sanFrancisco", "medium"],
  ["dubai", "mumbai", "high"],
  ["frankfurt", "newYork", "low"],
  ["beijing", "karachi", "high"],
  ["london", "dubai", "medium"],
  ["mumbai", "singapore", "critical"],
  ["newYork", "saoPaulo", "medium"],
  ["moscow", "tokyo", "high"],
];

export const attackArcs: AttackArc[] = routes.map(([a, b, severity]) => ({
  from: cities[a],
  to: cities[b],
  severity,
}));

export const threatFeedCounters = [
  { code: "PINJ", label: "Prompt Injection", value: 2365931, color: palette.brand },
  { code: "JBRK", label: "Jailbreak", value: 1375589, color: palette.brandLight },
  { code: "EXFL", label: "Data Exfiltration", value: 428258, color: palette.critical },
  { code: "POIS", label: "Data Poisoning", value: 185573, color: palette.high },
  { code: "XTRC", label: "Model Extraction", value: 62153, color: palette.medium },
  { code: "AGNT", label: "Rogue Agent", value: 20537, color: palette.silver },
];

/* ---------------- Overview visuals ---------------- */

// 72 data points of daily blocked attacks (deterministic wave + noise)
export const blockedDaily = Array.from({ length: 72 }, (_, i) => {
  const wave = Math.sin(i / 5) * 18 + Math.sin(i / 2.3) * 9;
  const trend = i * 0.6;
  const noise = ((i * 37) % 23) - 11;
  return Math.max(12, Math.round(60 + wave + trend + noise));
});

export const gaugeCards = [
  { title: "Runtime coverage", value: 94.62, stats: [["14", "apps inline"], ["2.4M", "prompts / day"]] },
  { title: "Model scan compliance", value: 98.04, stats: [["350", "scans"], ["6", "quarantined"]] },
  { title: "Agent autonomy", value: 86.24, stats: [["12.8k", "auto actions"], ["41", "need approval"]] },
] as const;

export const throughputSeries = [
  { m: "Jul", blocked: 41, flagged: 62, allowed: 88 },
  { m: "Aug", blocked: 44, flagged: 58, allowed: 84 },
  { m: "Sep", blocked: 52, flagged: 51, allowed: 80 },
  { m: "Oct", blocked: 61, flagged: 47, allowed: 76 },
  { m: "Nov", blocked: 72, flagged: 49, allowed: 71 },
  { m: "Dec", blocked: 79, flagged: 44, allowed: 69 },
];

export const severityMatrix = [
  { label: "Jul", layers: [14, 6, 3, 1] },
  { label: "Aug", layers: [18, 7, 2, 1] },
  { label: "Sep", layers: [12, 9, 4, 2] },
  { label: "Oct", layers: [20, 8, 3, 1] },
  { label: "Nov", layers: [16, 10, 5, 3] },
  { label: "Dec", layers: [22, 7, 4, 2] },
];

export const severityLegend = [
  { label: "Low", count: 102, color: palette.graphite },
  { label: "Medium", count: 47, color: palette.slate },
  { label: "High", count: 21, color: palette.high },
  { label: "Critical", count: 10, color: palette.critical },
];

export const surfaceCoverage = [
  { label: "Prompts & responses", value: 97, hint: "14 of 14 LLM apps inline" },
  { label: "RAG & retrieved content", value: 88, hint: "2 knowledge bases not yet scanned" },
  { label: "Agent tool calls", value: 76, hint: "3 MCP servers without allow-lists" },
  { label: "Model artifacts", value: 98, hint: "All registries scanned pre-deploy" },
];
