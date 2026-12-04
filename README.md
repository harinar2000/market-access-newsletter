# US Market Access Weekly

A static weekly briefing for US pharma market access leaders. Each issue is a JSON file. GitHub Pages serves this repository from the root of `main`. There is no build step.

Open the site and the latest issue loads, with the editor's note first. Stories are grouped into Specialty, Primary Care, Oncology, and Cross-segment. Filters narrow by segment and by category. The archive menu switches to an earlier week.

## View it locally

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080. The page loads JSON with `fetch`, so it needs a local server. Opening `index.html` directly from disk will not show an issue.

## Publish on GitHub Pages

1. Repository **Settings → Pages**.
2. Source: **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)**.
4. Save. The site is served at `https://harinar2000.github.io/market-access-newsletter/`.

`.nojekyll` is in the repo root so Pages publishes every file as-is.

## Add a new week

Issues publish on Fridays. The research process, sources, and tagging rules are in [RESEARCH_GUIDE.md](RESEARCH_GUIDE.md).

1. Add `issues/YYYY-MM-DD.json`. Use the Friday the issue covers as the date. Follow the schema below.
2. Run the validation command.
3. Insert an entry at the **top** of `issues/index.json` so the newest issue stays first:

```json
{
  "date": "YYYY-MM-DD",
  "title": "Same title as the issue file",
  "file": "YYYY-MM-DD.json"
}
```

4. Commit both files to `main`.

The site reads `issues/index.json`, shows the first entry by default, and lists every entry in the archive menu. A specific week is also available at `?issue=YYYY-MM-DD`.

Leave a published file at its original name so those links keep working. Edit one only to correct a factual error.

### Issue schema

```json
{
  "date": "YYYY-MM-DD",
  "title": "string",
  "summary": "Editor's note, 2–3 sentences",
  "segments": ["Specialty", "Primary Care", "Oncology"],
  "stories": [
    {
      "headline": "string",
      "segment": "Specialty | Primary Care | Oncology | Cross-segment",
      "category": "Payer & Pricing | Policy & Regulatory | Competitor Access",
      "summary": "2–3 sentences",
      "why_it_matters": "1 sentence",
      "source_name": "string",
      "source_url": "https://...",
      "published": "YYYY-MM-DD"
    }
  ]
}
```

`summary` on the issue is the editor's note shown at the top of the page. Each story needs exactly one segment and one category.

### Validate before you commit

```bash
python3 - <<'PY'
import json, sys, collections, re
path = sys.argv[1] if len(sys.argv) > 1 else "issues/2026-12-04.json"
d = json.load(open(path))
segs = {"Specialty", "Primary Care", "Oncology", "Cross-segment"}
cats = {"Payer & Pricing", "Policy & Regulatory", "Competitor Access"}
for s in d["stories"]:
    assert s["segment"] in segs and s["category"] in cats, s["headline"]
    assert re.match(r"\d{4}-\d{2}-\d{2}$", s["published"]) and s["source_url"].startswith("http")
print(len(d["stories"]), collections.Counter(s["segment"] for s in d["stories"]), collections.Counter(s["category"] for s in d["stories"]))
PY
```

Pass the new file path as an argument. The command prints the story count and the segment and category mix.

## Files

| File | Role |
|---|---|
| `index.html`, `styles.css`, `app.js` | The site |
| `issues/index.json` | Manifest of published issues, newest first |
| `issues/YYYY-MM-DD.json` | One weekly issue |
| `RESEARCH_GUIDE.md` | How to research and write the next issue |
| `.nojekyll` | Tells GitHub Pages not to run Jekyll |
