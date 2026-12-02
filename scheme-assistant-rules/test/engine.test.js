import assert from "node:assert/strict";
import fs from "node:fs";
import { evaluateAll } from "../engine.js";

const schemes = JSON.parse(fs.readFileSync(new URL("../data/schemes.json", import.meta.url), "utf8"));
const get = (profile, id) => evaluateAll(schemes, profile).find((r) => r.scheme_id === id);

// Empty profile -> everything needs more information
assert.equal(get({}, "CEN-APY").status, "NEEDS_MORE_INFORMATION");
// 35-year-old, bank account, not a tax payer -> APY eligible
assert.equal(get({ age: 35, has_bank_account: "yes", income_tax_payer: "no" }, "CEN-APY").status, "ELIGIBLE");
// Too old for APY -> ineligible
assert.equal(get({ age: 45, has_bank_account: "yes", income_tax_payer: "no" }, "CEN-APY").status, "INELIGIBLE");
// Tax payer -> not eligible for PM-KISAN even with land
assert.equal(get({ owns_land: "yes", income_tax_payer: "yes" }, "CEN-PMKISAN").status, "INELIGIBLE");
// Landowner, non-tax-payer -> only potentially eligible (manual condition remains)
assert.equal(get({ owns_land: "yes", income_tax_payer: "no" }, "CEN-PMKISAN").status, "POTENTIALLY_ELIGIBLE");
// PM-JAY: 72 years old passes automatically; 35 needs list verification
assert.equal(get({ age: 72 }, "CEN-PMJAY").status, "ELIGIBLE");
assert.equal(get({ age: 35 }, "CEN-PMJAY").status, "POTENTIALLY_ELIGIBLE");
// PMAY-G: urban resident is ineligible
assert.equal(get({ residence: "urban", housing: "none" }, "CEN-PMAYG").status, "INELIGIBLE");
// Results are sorted best-first
const order = evaluateAll(schemes, { age: 72, residence: "urban" }).map((r) => r.status);
assert.ok(order.indexOf("INELIGIBLE") > order.indexOf("ELIGIBLE"));

console.log("All engine tests passed");
