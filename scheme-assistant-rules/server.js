
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { evaluateAll } from "./engine.js";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(ROOT, "public");
const RULES_FILE = path.join(ROOT, "data", "schemes.json");

const cleanProfile = (p = {}) => {
  const allowed = [
    "age", "state", "residence", "housing",
    "owns_land", "income_tax_payer", "has_bank_account"
  ];
  return Object.fromEntries(
    allowed
      .filter(k => p[k] !== undefined && String(p[k]).trim() !== "")
      .map(k => [k, String(p[k]).slice(0, 100)])
  );
};

const normalize = s =>
  String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

async function loadSchemes() {
  const response = await fetch("http://localhost:5000/api/schemes?limit=100");
  if (!response.ok) throw new Error("Could not load schemes from MongoDB backend");

  const data = await response.json();
  const databaseSchemes = data.data || [];
  const templates = JSON.parse(fs.readFileSync(RULES_FILE, "utf8"));

  return databaseSchemes.map(s => {
    const template = templates.find(
      t => normalize(t.name) === normalize(s.name)
    );

    return {
      id: String(s._id),
      name: s.name,
      department: s.department || "Government of India",
      level: "Central",
      states: s.state && s.state !== "All India" ? [s.state] : ["ALL"],

      // Only reuse rules when the scheme names match exactly.
      // Otherwise require official verification.
      rules: template?.rules || [{
        type: "manual",
        label: "Please verify your eligibility with the official scheme authority",
        label_hi: "कृपया आधिकारिक योजना प्राधिकरण से अपनी पात्रता सत्यापित करें"
      }],

      benefits: s.benefits || "Check the official scheme website.",
      documents: s.documents || [],
      procedure: s.applicationProcess ? [s.applicationProcess] : [],
      url: s.officialLink || "",
      last_verified: "Verify on the official portal",
      i18n: template?.i18n || {}
    };
  });
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css",
  ".json": "application/json"
};

const send = (res, code, body, type = "application/json; charset=utf-8") => {
  res.writeHead(code, { "Content-Type": type });
  res.end(body);
};

http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/api/match") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
      if (body.length > 50000) req.destroy();
    });

    req.on("end", async () => {
      try {
        const { profile } = JSON.parse(body || "{}");
        const schemes = await loadSchemes();
        const results = evaluateAll(schemes, cleanProfile(profile));

        send(res, 200, JSON.stringify({ results }));
      } catch (error) {
        console.error(error);
        send(res, 500, JSON.stringify({
          error: "Unable to load scheme data. Check that the backend is running."
        }));
      }
    });
    return;
  }

  if (req.method === "GET") {
    const urlPath = decodeURIComponent(req.url.split("?")[0]);
    const file = path.normalize(
      path.join(PUBLIC, urlPath === "/" ? "index.html" : urlPath)
    );

    if (!file.startsWith(PUBLIC) || !fs.existsSync(file) ||
        fs.statSync(file).isDirectory()) {
      return send(res, 404, "Not found", "text/plain");
    }

    return send(
      res, 200, fs.readFileSync(file),
      MIME[path.extname(file)] || "application/octet-stream"
    );
  }

  send(res, 405, "Method not allowed", "text/plain");
}).listen(3000, () => {
  console.log("Chatbot running at http://localhost:3000");
});
