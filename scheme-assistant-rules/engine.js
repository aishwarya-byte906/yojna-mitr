// Rule-based eligibility engine. No AI, fully deterministic.
//
// A scheme looks like:
//   { id, name, states: ["ALL"] | ["Madhya Pradesh", ...], rules: [ ...rule ], ... }
// A rule is one of:
//   { field, op: "eq|neq|in|gte|lte", value, label, label_hi }   -> checked against the profile
//   { type: "manual", label, label_hi }                          -> cannot be checked automatically
//   { type: "any", options: [rule, ...], label, label_hi }       -> passes if ANY option passes
// Results per rule: pass | fail | missing | verify

const norm = (v) => String(v).trim().toLowerCase();
const blank = (v) => v === undefined || v === null || String(v).trim() === "";

function evalRule(rule, p) {
  if (rule.type === "manual") return { result: "verify" };

  if (rule.type === "any") {
    const subs = rule.options.map((o) => evalRule(o, p));
    if (subs.some((s) => s.result === "pass")) return { result: "pass" };
    const missing = subs.find((s) => s.result === "missing");
    if (missing) return { result: "missing", field: missing.field };
    if (subs.some((s) => s.result === "verify")) return { result: "verify" };
    return { result: "fail" };
  }

  const v = p[rule.field];
  if (blank(v)) return { result: "missing", field: rule.field };

  let ok;
  switch (rule.op) {
    case "eq":  ok = norm(v) === norm(rule.value); break;
    case "neq": ok = norm(v) !== norm(rule.value); break;
    case "in":  ok = rule.value.map(norm).includes(norm(v)); break;
    case "gte": ok = Number(v) >= Number(rule.value); break;
    case "lte": ok = Number(v) <= Number(rule.value); break;
    default: throw new Error(`Unknown op "${rule.op}" in scheme rule`);
  }
  return { result: ok ? "pass" : "fail", field: rule.field, value: v };
}

export function evaluateScheme(scheme, profile) {
  const checks = [];

  // Geographic restriction
  const states = scheme.states || ["ALL"];
  if (!states.includes("ALL")) {
    const r = blank(profile.state)
      ? { result: "missing", field: "state" }
      : { result: states.map(norm).includes(norm(profile.state)) ? "pass" : "fail", field: "state", value: profile.state };
    checks.push({ label: `Resident of: ${states.join(", ")}`, label_hi: `निवासी: ${states.join(", ")}`, ...r });
  }

  for (const rule of scheme.rules || []) {
    checks.push({ label: rule.label, label_hi: rule.label_hi, ...evalRule(rule, profile) });
  }

  const has = (x) => checks.some((c) => c.result === x);
  const status = has("fail") ? "INELIGIBLE"
    : has("missing") ? "NEEDS_MORE_INFORMATION"
    : has("verify") ? "POTENTIALLY_ELIGIBLE"
    : "ELIGIBLE";

  return {
    scheme_id: scheme.id,
    scheme_name: scheme.name,
    department: scheme.department,
    level: scheme.level,
    status,
    checks,
    missing_information: [...new Set(checks.filter((c) => c.result === "missing").map((c) => c.field))],
    benefits: scheme.benefits,
    required_documents: scheme.documents,
    how_to_apply: scheme.procedure,
    official_url: scheme.url,
    last_verified: scheme.last_verified,
    i18n: scheme.i18n || {},
  };
}

const ORDER = { ELIGIBLE: 0, POTENTIALLY_ELIGIBLE: 1, NEEDS_MORE_INFORMATION: 2, INELIGIBLE: 3 };

export function evaluateAll(schemes, profile) {
  return schemes.map((s) => evaluateScheme(s, profile)).sort((a, b) => ORDER[a.status] - ORDER[b.status]);
}
