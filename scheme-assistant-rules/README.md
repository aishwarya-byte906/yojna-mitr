# Government Scheme Assistant (rule-based, no API key)

Checks which government schemes a citizen may be eligible for using **plain rules in `data/schemes.json`**.
No AI model, no API key, no internet calls, **no npm packages**. Works offline.

## Run
1. Install Node.js 18 or newer.
2. In this folder run: `npm start`
3. Open http://localhost:3000

Run the tests with `npm test`.

## How it works
`public/index.html` (form) -> `POST /api/match` -> `engine.js` compares the answers with each scheme's `rules` -> results.

Statuses (computed by code, never guessed):
- **ELIGIBLE** - every rule passes
- **POTENTIALLY_ELIGIBLE** - rules pass, but a `manual` condition still needs checking by the citizen
- **NEEDS_MORE_INFORMATION** - some answer is missing (the form highlights those fields)
- **INELIGIBLE** - at least one rule fails

## Add or edit a scheme (`data/schemes.json`, no restart needed)
```json
{
  "id": "MP-EXAMPLE-01", "name": "Scheme name", "department": "Dept", "level": "State",
  "states": ["Madhya Pradesh"],
  "rules": [
    {"field": "age", "op": "gte", "value": 60, "label": "You are 60 or older", "label_hi": "आपकी आयु 60 वर्ष या अधिक है"},
    {"type": "manual", "label": "You hold a valid ration card", "label_hi": "आपके पास वैध राशन कार्ड है"}
  ],
  "benefits": "...", "documents": ["..."], "procedure": ["..."],
  "url": "https://...", "last_verified": "2026-11-01",
  "i18n": {"hi": {"name": "...", "benefits": "...", "documents": ["..."], "procedure": ["..."]}}
}
```
- `states`: `["ALL"]` or a list of states/UTs.
- Rule operators: `eq`, `neq`, `in` (value is a list), `gte`, `lte`.
- `{"type":"any","options":[...]}` passes if any option passes.
- `{"type":"manual"}` is for conditions that can't be checked from the form (list membership, etc.).

## Add a new question (e.g. annual income)
1. `server.js`: add the field name to `ALLOWED`.
2. `public/index.html`: add an entry to `FIELDS` (and use `type:"number"` or `opts`).
3. `public/i18n.js`: add a label for the field in each language.
4. Use it in a rule, e.g. `{"field":"income","op":"lte","value":300000,"label":"..."}`.

## Add a language
Copy the `en` block in `public/i18n.js`, translate it, and add the language to `LANGS`. Add `label_xx` and `i18n.xx` to schemes as needed (falls back to English).

## Notes
- The 4 sample schemes are demo data written from memory. **Verify every detail** against official sources before real use.
- JSON API: `POST /api/match` with `{"profile":{"age":35,"residence":"rural", ...}}` returns `{"results":[{"scheme_id","status","checks","missing_information",...}]}` (scheme IDs unchanged).
- Nothing is stored or logged. Before going public, put it behind HTTPS and add rate limiting.
