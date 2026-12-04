# US Market Access Weekly — Research Guide

The repeatable process for building each weekly issue. Owner: Harinarayanan Ramachandran (US pharma market access, Pfizer brands).
Issues publish each Friday as `issues/YYYY-MM-DD.json` and render on the GitHub Pages site (harinar2000).

## 1. Scope
- **Geography:** US only. Skip EU, Canada and Asia reimbursement news, even for US brands.
- **Window:** news published in the previous 7 days (Sat to Fri). Go up to 10–14 days back only for a major item missed last week (for example a CMS release that landed the day after the last issue), and use the real publish date.
- **Mix:** (a) payer, pricing and reimbursement; (b) policy and regulatory; (c) competitor access moves.
- **Target:** 15–25 stories, roughly balanced across Specialty, Primary Care and Oncology. Keep 5 or fewer Cross-segment.

## 2. Sources to scan (in this order)

### Government and primary sources (check every week)
| Source | What to look for |
|---|---|
| CMS Newsroom — cms.gov/newsroom | Negotiation (MDPNP) milestones, Part B/D rules, NCDs, CMMI models (GLOBE, GUARD, CGT Access, GLP-1 Bridge/BALANCE) |
| CMS MDPNP page + HPMS memos | Selected-drug list changes, deselections, MFP effectuation guidance |
| Federal Register — federalregister.gov (search CMS, HRSA, FDA, DOL/EBSA) | Proposed and final rules, effective dates |
| HRSA OPA — hrsa.gov/opa | 340B Rebate Model Pilot status, guidance |
| FDA — Novel Drug Approvals 2026, Oncology Approval Notifications, Biosimilar approvals, Purple Book | Approvals that change competitive access, especially biosimilars and generics hitting IRA drugs |
| Congress.gov / committee press releases (E&C, W&M, HELP, Finance) | PBM, 340B, IRA "pill penalty" and biosimilar bills |
| State PDABs — Maryland, Colorado, Oregon, Washington, Minnesota | UPL votes, cost reviews, litigation (e.g., Amgen v. Colorado on Enbrel) |
| White House / TrumpRx | MFN deals, TrumpRx additions |

### Trade press (daily scan, weekly digest)
- **Fierce Pharma** (fiercepharma.com/pharma), plus the weekly Oral GLP-1 Tracker
- **Fierce Healthcare** (fiercehealthcare.com/payers)
- **Endpoints News** (partly paywalled; use headlines as leads, then confirm in an open source)
- **STAT** (policy, PBM, 340B; partly paywalled)
- **BioPharma Dive**: launch prices and analyst views
- **Drug Channels** (drugchannels.net): PBM, Part D, 340B and gross-to-net analysis
- **Managed Healthcare Executive / Formulary Watch**: formulary and P&T news
- **Becker's Payer Issues**: payer and PBM moves
- **KFF / KFF Health News**: Medicare Part D, GLP-1 coverage, copay accumulators
- **AHA News / NCPA / Pink Sheet (Citeline)**: 340B, pharmacy, policy
- **Reimbursement Watch, AJMC, Targeted Oncology / OncLive**: Part B and oncology reimbursement

### Payer and PBM primary documents
- PBM exclusion lists: **Express Scripts NPF** (express-scripts.com/pdf/formulary/...), **CVS Caremark** Standard/Advanced Control and template formularies, **Optum Rx** Premium/Select. Each PBM usually publishes in July/Aug for January and has mid-year updates.
- Consultant reviews of those lists: PSG, PHSL, FormuLedger.
- Regional plan P&T bulletins (Horizon BCBSNJ, BCBS MI, Highmark, Blue Shield CA, etc.), often syndicated on pubt.io.
- Prime Therapeutics, Evernorth/Cigna, CVS Health and UnitedHealth newsrooms.

### Manufacturer sources (competitor launches and copay programs)
- Company press releases, for launch, WAC, and patient support or copay programs.
- State price-transparency disclosures (VT, CO, CT, OR) for WAC at launch.
- PR Newswire / Business Wire, searched for "list price", "WAC", "copay", "formulary".

### Suggested search queries (swap in the current dates)
- `CMS drug price negotiation news <Month YYYY>`
- `PBM formulary exclusion <YYYY+1>` / `Express Scripts formulary changes <YYYY+1>`
- `340B rebate model <Month YYYY>`
- `prescription drug affordability board upper payment limit <Month YYYY>`
- `FDA approves <Month YYYY> oncology` then `<brand> price WAC launch`
- `biosimilar launch formulary preferred <Month YYYY>`
- `GLP-1 coverage employer Medicare <Month YYYY>`
- `copay accumulator <Month YYYY>`
- Pfizer-relevant: `Pfizer <brand> formulary`, `Vyndamax Attruby formulary`, `Xeljanz generic`, `TrumpRx Pfizer`

## 3. Verification rules (no exceptions)
1. **Open every source page** (WebFetch, or curl if the fetch is blocked) before you write the story. Don't rely on search snippets alone.
2. Use the source's own **publish date** (YYYY-MM-DD). If the page has no date, use a dated page that carries the same news (e.g., a meeting notice or press release), or leave the story out.
3. **No invented facts or quotes.** Numbers (prices, % cuts, counts, dates) must appear in the cited source. Attribute secondary figures in the text ("per a Roche spokesperson cited by BioPharma Dive").
4. Prefer **primary sources** (CMS, FDA, PBM PDFs, company PRs) over aggregators. When an aggregator is the only open source, name it as the source.
5. Live compilations (e.g., FormuLedger) can change. Note the date you checked them and use conservative wording.
6. Leave out ex-US items, even when the brand is relevant.

## 4. Tagging rules

### Segment (exactly one per story)
| Segment | Use for |
|---|---|
| **Specialty** | Immunology/I&I, rare disease, ATTR/cardiomyopathy, hematology (non-malignant), neurology specialty, dermatology systemics, biosimilars of specialty biologics, Part B infused non-oncology drugs, specialty copay or accumulator policy, gene and cell therapy (non-oncology) |
| **Primary Care** | Diabetes, obesity/GLP-1s, SGLT2/DPP-4, cardiovascular (lipids, hypertension, anticoagulants), respiratory (asthma/COPD inhalers), vaccines, women's health, migraine, mental health pills, broad retail generics |
| **Oncology** | Cancer therapeutics, oncology supportive care (e.g., pegfilgrastim, denosumab-oncology), oncology biosimilars, CAR-T and oncology cell therapy, oncology Part B buy-and-bill economics |
| **Cross-segment** | Only broad policy that cuts across all three with no clear lean, e.g., the overall MDPNP price announcement, 340B, PBM transparency law, Part D market structure. Keep it to 5 or fewer per issue. If one segment dominates, tag that segment. |

Tie-breakers: tag by the **therapeutic area of the drugs most affected**. If one source covers drugs in several segments (e.g., negotiated prices), split it into segment-specific stories when each angle is distinct.

### Category (exactly one per story)
| Category | Use for |
|---|---|
| **Payer & Pricing** | PBM/payer formulary and UM decisions as payer actions, rebates, WAC or list price moves, net-price benchmarks, 340B economics, reimbursement rates (ASP/MFP add-on), Part D plan market |
| **Policy & Regulatory** | Legislation, CMS/HRSA/DOL rules, IRA milestones, CMMI models, state PDABs, FDA approvals or filings, court rulings and enforcement |
| **Competitor Access** | A manufacturer's access position: formulary wins and losses (framed by brand), launch pricing plus support or copay programs, contracting, DTC/TrumpRx cash programs, script share in contested classes |

If a story is "PBM excludes brand X, prefers brand Y", use **Competitor Access** when the brand-versus-brand outcome is the point, and **Payer & Pricing** when the PBM's overall list strategy is the point.

## 5. Writing rules
- **Headline:** 15 words or fewer, factual, and names the brand, payer or agency.
- **Summary:** 2–3 sentences covering what happened, the key numbers and dates, and who is affected.
- **why_it_matters:** 1 sentence aimed at a US market access lead. Make it actionable (forecast, contracting, pull-through, PA strategy).
- Flag Pfizer-relevant implications where they exist (e.g., Vyndamax, Xeljanz, LITFULO, oncology portfolio, TrumpRx).
- **Editor's note (summary):** 2–3 sentences on the week's 2–3 biggest themes.

## 6. JSON schema (`issues/YYYY-MM-DD.json`)
```json
{
  "date": "YYYY-MM-DD",
  "title": "string",
  "summary": "2-3 sentence editor's note",
  "segments": ["Specialty", "Primary Care", "Oncology"],
  "stories": [
    {
      "headline": "string",
      "segment": "Specialty | Primary Care | Oncology | Cross-segment",
      "category": "Payer & Pricing | Policy & Regulatory | Competitor Access",
      "summary": "2-3 sentences",
      "why_it_matters": "1 sentence for a market access lead",
      "source_name": "string",
      "source_url": "https://... (a page actually opened)",
      "published": "YYYY-MM-DD"
    }
  ]
}
```
Validation checks before you publish:
```bash
python3 - <<'PY'
import json,sys,collections,re
d=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'issues/LATEST.json'))
segs={"Specialty","Primary Care","Oncology","Cross-segment"}; cats={"Payer & Pricing","Policy & Regulatory","Competitor Access"}
for s in d["stories"]:
    assert s["segment"] in segs and s["category"] in cats, s["headline"]
    assert re.match(r"\d{4}-\d{2}-\d{2}$", s["published"]) and s["source_url"].startswith("http")
print(len(d["stories"]), collections.Counter(s["segment"] for s in d["stories"]), collections.Counter(s["category"] for s in d["stories"]))
PY
```

## 7. Weekly workflow (about 60–90 minutes)
1. **Mon–Thu:** save leads into `scratch/leads-YYYY-MM-DD.md` (URL, date, one-line note).
2. **Fri AM:** run the source sweep in section 2, open and verify each lead, and drop anything outside the window or unverifiable.
3. Tag the stories (section 4), check the segment balance, and trim to 15–25.
4. Write the JSON (a helper script can live in `scratch/`), run the validation, and write the editor's note last.
5. Commit to the GitHub Pages repo. The site lists issues by date and filters by segment and category.
6. Carry unresolved items (e.g., pending final guidance, upcoming PDAB votes, PDUFA dates) into a "watch next week" note in scratch.

## 8. Recurring watch items (as of 2026-12-04)
- 340B Rebate Model Pilot (scheduled for Jan 1, 2027) and the Van Hollen/Hawley delay bill / H.R. 10770
- MDPNP: final MFP effectuation guidance; fourth-cycle selection (up to 20 drugs) by Feb 1, 2027; CMS's MFP explanations due Mar 1, 2027
- GLOBE model launch Jan 1, 2027; GUARD (Part D) status
- Maryland PDAB ad hoc meeting Dec 14, 2026; Colorado Enbrel UPL appeal (Federal Circuit)
- Jan 1, 2027 PBM formulary effective dates (ESI, CVS, Optum); January list-price increases
- Medicare GLP-1 Bridge through 2027; employer GLP-1 coverage decisions
- Copay accumulator enforcement and litigation
