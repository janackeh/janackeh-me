# QA report, janackeh.me redesign

- Repo: https://github.com/janackeh/janackeh-me, branch `redesign/2026-11` (from 47dde21), PR https://github.com/janackeh/janackeh-me/pull/2. Round 1 tested at 86bef9b. Round 2 (design QA fixes) tested at c736736. **Round 3 (content decisions) tested at 2ea2c44, the current head**
- Tested: round 1 Nov 28, 2026, 10:35 to 10:50 PM PT; round 2 Nov 28, 2026, about 11:05 to 11:35 PM PT; on this box, at http://localhost:8765 (python http.server from the repo root), headless Google Chrome via Playwright, Lighthouse, axe-core 4.x.
- Governing spec: `docs/design/stage2-spec/DESIGN.md` rev 2.3 (committed with the round 2 `DESIGN-QA-RESULT.md` in the content commit).
- Not done here: no deploy, no test on the production URL with the new build, no real phone or Safari or Firefox test, no screen reader test. Design QA passed in round 2. Deploy needs its own authorization.

Paths below are relative to `/workspace/website-redesign/`.

| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | Production baseline captured and tagged | PASS | Live files hash-match 2293ed6; tag `prod-baseline-2026-11-28` pushed (`git ls-remote` verified); `baseline/live/`, `baseline/screenshots/` (5 routes x 5 widths), `baseline/links.md`, `baseline/lighthouse/summary.txt` |
| 2 | Rollback package, checksum, runbook and dry run | PASS | `rollback/janackeh-me-rollback-2293ed6.zip` + `.sha256`, `rollback/RESTORE.md` (Cloudflare version IDs), `rollback/DRY-RUN.txt` (17 of 17 files match production) |
| 3 | Branch from 47dde21 with hashes verified | PASS | `git merge-base` = 47dde21...; master 8712204 is an ancestor; merges into master with no conflicts (`git merge-tree`) |
| 4 | Nav: Work, Approach, Experience, About + Connect; Resources dropped; old anchors #toolkit, #help, #journey work | PASS | `release/qa/qa-log.txt` ANCHORS, NAV-390-*, NAV-768-*; `release/screenshots/home-*.png` |
| 5 | Resolution Engine: 4 stages incl. Decide, real ARIA tablist, arrows/Home/End, Start over, no-JS ordered list | PASS | qa-log ENG-1 to ENG-16; `release/qa/engine-state.png`, `release/qa/engine-nojs.png` |
| 6 | Selected tab and secondary button borders per spec | PASS | ENG-14 (2px #852D60, weight 700); `release/contrast-check.txt` (tab edge 8.26:1, secondary edge 3.83:1 on canvas) |
| 7 | "How I put AI to work" replaces the ecosystem graphic; "Practical AI workflows" label | PASS | `index.html`; `release/screenshots/home-1440.png` |
| 8 | One shared /tokens.css, Satoshi kept, dark theme retired on all pages | PASS | every page links `/tokens.css`; no dark CSS and no theme toggle markup; with the OS set to dark every route renders the light canvas `rgb(250, 247, 242)`: `release/qa/dark-scheme-check.txt` |
| 9 | Proof strip uses verified facts only | PASS | C8, C9 verified in Career Facts; third item is a practice, not a metric. `release/CONTENT-LOG.md` |
| 10 | Content: every factual claim verified | **PASS** | Decisions applied (relayed under Janackeh's instruction to settle routine items from her career records): current senior role shows years only ("2026 to present", no month anywhere); "Los Angeles, CA" only, no work-mode word anywhere (grep 0); SunTrust left off; title spelled "Escalation Specialist" to match the shipped resume; resume.pdf restored to the production file (sha256 3b08962b... equals https://janackeh.me/resume.pdf); "Zendesk" label cropped out of the Signal screenshot. Every row Verified with a source: `release/CONTENT-LOG.md` |
| 11 | Writing rules: no em dashes, en dashes or arrow characters in copy | PASS | grep over all shipped HTML, CSS, JS and README (characters and entities): 0 hits. Exception: `banner.html` keeps old rose colors (unlinked LinkedIn banner source, 307 on live) |
| 12 | No invented facts or metrics; no time-savings or adoption claims; no Salesforce/Zendesk/Shopify | PASS | `release/CONTENT-LOG.md`; grep 0 hits |
| 13 | Personal AI agents framed as outside of work; Resolve sandbox only, extraction mocked; no money-making angle | PASS | `index.html` copy; CONTENT-LOG |
| 14 | Responsive at 1440, 1024, 768, 390, 320: no horizontal overflow, all routes 200 | PASS | Round 2 re-shot: `release/screenshots/` (25 shots), `report.json` 0 problems; `tools/minfont.js` overflow 0 at 1440, 1024 and 320 |
| 15 | Accessibility: axe WCAG 2.0/2.1/2.2 A and AA + best practice, every route at 1440 and 390 | PASS | Round 2: `release/qa/axe_*.json`, 0 violations on all 10 runs |
| 16 | Keyboard: visible 2px focus ring, not hidden by sticky nav, skip link | PASS | qa-log FOCUS (first 120 tab stops on home) |
| 17 | Menu disclosure: aria-expanded, Escape closes and returns focus, link closes | PASS | NAV-390-1..4, NAV-768-1..4 |
| 18 | Target size 44px for controls (48px spec inputs) | PASS | qa-log TARGET (home); `tools/minfont.js` 0 controls under 44px on all 5 routes at 1440, 1024 and 320; standalone homepage text links now 44px |
| 19 | Text and non-text contrast | PASS | `release/contrast-check.txt`, `release/token-check-output.txt` (54 pairs), axe color-contrast 0 |
| 20 | Reduced motion respected | PASS | qa-log MOTION (transitions 1ms, opacity-only fade) |
| 21 | Demos still work (call-note draft, mispick scenarios), no console errors | PASS | DEMO-1, DEMO-2, INV-1, INV-2, CS-1, CS-2; `release/qa/demo-drafted.png`, `release/qa/investigation-run.png` |
| 22 | No console errors or failed requests on any route | PASS | qa-log CONSOLE (10 runs), screenshots report.json |
| 23 | Links | PASS | `release/links.md`: only "not ok" are the bare Google Fonts preconnect origins in banner.html (404 at root is expected; banner.html is no longer in the deploy package) and LinkedIn returning 999 to the script (its anti-bot reply; the same URL passed in round 1) |
| 24 | Performance not worse than production | PASS (with caveat) | `release/lighthouse/summary.txt` vs `baseline/lighthouse/summary.txt`. Round 2: home mobile 99 (production 93), desktop 100 (99); every page accessibility 100 (production 91 to 96), best practices 100, SEO 100; worst CLS 0.034. Caveat: local server, no CDN compression, so byte counts (home 295 KB uncompressed) are not comparable to production |
| 25 | Privacy and security: no secrets, no trackers, demos send nothing | PASS | grep for keys/tokens: 0; page scripts have no fetch/XHR/beacon/socket; third parties: Fontshare CSS (Satoshi) only, JetBrains Mono self-hosted |
| 26 | resume.pdf identical to production | PASS | Restored with `git checkout 2293ed6 -- resume.pdf`; sha256 3b08962bfeca4f0853a00800cdcbbc025628330fd93eee086aa1a8d1bc18e20d matches the repo file, the preview at :8765 and https://janackeh.me/resume.pdf (fetched Nov 28, 2026). Merging no longer changes the shipped resume |
| 27 | Static assets package, repo-root layout, no .git | PASS | Rebuilt from 2ea2c44: `release/janackeh-me-redesign.zip`, 28 files, Python zipfile, testzip OK, sha256 `185b8db0c5bb169edac42c0fce583380affe8cfae676e385122a3e288d399dc7`. Leaves out `docs/` and `banner.html` (ruling F3). Unzipped and served: all routes 200, /banner.html 404, every file hash-equal to HEAD |
| 28 | Design QA by Design Style | **PASS** (with follow-ups) | Round 2 verdict "PASS WITH FOLLOW-UPS", all B1 to B7 fixed, no regressions: `docs/design/stage2-spec/DESIGN-QA-RESULT.md` (committed with spec rev 2.3). Post-launch follow-ups listed below |
| 29 | Not deployed, not merged, PR #1 left open | PASS | No Cloudflare action; PR #1 and #2 both open, neither merged |
| 30 | B1 engine tabs: 4 across only at 1200px+, 2x2 from 360 to 1199, 1 column under 360; no mid-word breaks | PASS | qa-log B1-1440, 1200, 1199, 1024, 768, 390, 360, 320 (column count, each label one line, no overflow, overflow-wrap normal); `release/qa/b1-tabs-1024.png`, `b1-tabs-320.png`, `b1-tabs-1200.png` |
| 31 | B2 flag chips: aria-pressed, selected 2px accent-strong + 700 + check icon, unselected 1.5px edge-strong, 44px | PASS | qa-log B2, B-SRC; `release/qa/b2-flag-grid.png`, `b2-flag-chip-toggled.png` |
| 32 | B3 demo mode toggle: active rose-tint, 2px accent-strong, 700, 44px, 16px | PASS | qa-log B3 (also swaps aria-pressed on click), B-SRC; `release/qa/b3-mode-toggle.png` |
| 33 | B4 spec inputs: 1.5px edge-strong, 48px, 15px | PASS | qa-log B4, B-SRC |
| 34 | B5 no screen text under 14px on demo, case-study, investigation | PASS | `tools/minfont.js`: 0 visible text nodes under 14px on all 5 routes at 1440, 1024 and 320 (demo checked after a draft is generated) |
| 35 | B6 44px targets on .seg, .select, .flag-chip, .reset-btn, .copy-btn | PASS | `tools/minfont.js`: 0 buttons, selects, inputs or tabs under 44px (48px for .spec-input) |
| 36 | B7 playbook steps: aria-current=step, bold label, ring | PASS | qa-log B7 (after scrolling to Compare: active steps 3 to 5 have aria-current, 700 and a 2px accent-strong ring; others none); `release/qa/b7-playbook-active.png` |
| 37 | Follow-ups F5, F6, F7 | PASS | meta dots aria-hidden and ink-secondary; no #f5f5f7 left (grep); homepage standalone text links 44px |


## Fixes made during round 1 QA (correction pass 1 of 2)

1. axe aria-allowed-role: tabpanel role on `li`. Panels are now `div` inside presentation list items.
2. Desktop CLS 0.156 from the engine collapsing after JS. Enhanced layout is now reserved with a `js` class set in the head. CLS 0.034.
3. Investigation: comparison table had role=table without rows; dimmed decision nodes failed contrast (opacity). Added row and cell roles, replaced opacity with secondary ink and dashed edge, white label on the accent result.

## Known deviations from the spec

- Proof strip stacks in one column at 900px and up (3 across from 640 to 899). Ruled not blocking (F1); the 1200px+ trial was reverted, see round 2 notes.
- Case-study pages: "On this page" link rows and card styling were added, but the sticky table-of-contents rail and summary-card rows from 12.4 were not built.
- Engine stage 1 copy drops the word "actually" (writing rules ban it). Accepted, spec rev 2.2.
- `banner.html` (not linked, 307 on live) keeps its old rose colors. Left out of the deploy ZIP (F3).

## Round 2 notes (design QA fixes)

- Scripted checks: 67 of 67 pass (`release/qa/qa-log.txt`, `qa-results.json`), up from 54; the new checks cover B1 to B7.
- Chrome on this box computes every 1.5px border as 1px, at DPR 1, 2 and 3 alike (Design Style saw the same). So the 1.5px rows are proven from the last declared CSS rule (qa-log B-SRC). The painted 1px edge-strong edge is still 3.83:1 on canvas and 4.09:1 on white, above 3:1.
- B1 needed one change beyond the QA file: at exactly 1200 and 360 wide, "Investigate" was 2px wider than its tab. I trimmed the tab's left and right padding by 2 to 3px and the badge gap by 2px, and the label now fits.
- F1 proof strip three across at 1200px+: I tried it. Captions wrapped to 3 to 6 lines at 1200 to 1440, so I reverted it. It stays a follow-up.
- Rulings applied: dropping "actually" is accepted; banner.html is out of the deploy ZIP; the case-study rail and summary rows (F2), Fontshare (F4) and the Signal screenshot "Zendesk" label (F8, for Janackeh) are follow-ups.
- Pending content items (C1, C6, C10, Escalations spelling, resume) were not touched.

## Round 3 (content decisions), Nov 28, 2026, about 11:20 to 11:45 PM PT

- Changes: Escalation spelling, resume.pdf restored to production, Signal screenshot cropped 47px off the top (now 1000 x 537; "Zendesk" label gone, no other edits; img width and height updated; alt text unchanged and accurate). Years-only date and location-only copy were already in place; grep confirms no month for the current role and no work-mode word.
- Regression: scripted checks 67 of 67 pass (including axe on all 5 pages at 1440 and 390, 0 violations); screenshots of all 5 routes at 5 widths, 0 problems; every route and key asset returns 200 at :8765.

## Post-launch follow-ups (not done in this release)

- **F1:** proof strip three across at 1200px and up (trial reverted in round 2).
- **F2:** case-study sticky "On this page" rail at 1200px and up, plus labeled TL;DR rows (spec 12.4).
- **F3:** banner.html: restyle under D6 or delete from the repo (already left out of the deploy ZIP).
- **F4:** optionally self-host Satoshi (license check first).
- **F9:** demo mode pills at 320 wrap to 3 lines; stack them full width below 360px.
- **F10:** investigation "Received" inputs at 360 are cut off beside their labels; put labels above inputs below 480px.
- **F11:** demo and investigation footer links are 22px tall; pad to 44px.
- F8 (Zendesk label) is closed by the crop in round 3.

## Release attempt, Nov 28, 2026 (not deployed)

- 11:22 PM PT: PR #2 merged into master with a normal merge commit, **a0c8e6b3389391a1dd442e6154350aa097b26ed7** (tree identical to 2ea2c44). The deploy file set at master matches `janackeh-me-redesign.zip` (sha256 185b8db0...) exactly: 28 files, no docs/ or banner.html.
- 11:23 PM PT: Cloudflare deploy **stopped**. The assets upload session for Worker `index` was created (3 buckets of 7 files), but uploading the first bucket failed: `POST /accounts/{account}/workers/assets/upload returned HTTP 401 Unauthorized: Cloudflare did not accept this connection's credentials`. The connector always sends its own session credential and cannot send the one-hour upload JWT that this endpoint requires. No Worker version was created and no deployment was made. Per the brief, no workaround was tried.
- Production unchanged (checked 11:23 PM PT): Cloudflare still reports deployment 2aceabb5-790a-415e-b90b-8eb409153fed with version 81f692b1-efc6-4894-bd8c-accf1c00c879 (#11) at 100%; no new version exists. Live `/`, `/style.css` and `/resume.pdf` hashes match the production baseline. No rollback needed.
- Not committed to master: the brief's record step assumed a deploy, and the stop rule says to change nothing else after a refused write.
- **Live:** deployed by Chief Of Staff as version 1ff6304c-1833-4c3a-92a2-f735ce674841, deployment 442278c4, from master a0c8e6b; live hashes verified at 11:35 PM PT, Nov 28, 2026.
