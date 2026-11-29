# DESIGN-QA-RESULT: janackeh.me redesign (PR #2)

**Verdict: FAIL.** 7 blocking fixes. They are all CSS, markup or small JS changes, and none needs her input. Re-QA after the fixes.
**Run:** Nov 28, 2026, about 10:55 to 11:25 PM PT, by Design Style, using the design-check method.
**Build tested:** https://github.com/janackeh/janackeh-me/pull/2, branch redesign/2026-11, HEAD 86bef9b72b06f2b0684b6d05c151bcde6014f988 (the PR head and the local HEAD match; the working tree is clean). Served by Website Bot's preview at http://localhost:8765 from /workspace/website/janackeh-me.
**Spec:** stage2-spec/DESIGN.md, revision 2.1 at test time; revision 2.2 adds the QA corrections noted below.
**Environment:** headless Google Chrome via Playwright (/workspace/pwenv). Viewports 1440, 1024, 768, 390 and 320 wide, 900 tall, DPR 1. No Safari, iOS, physical device or screen reader was used, so those are not tested.
**Not relied on:** Website Bot's screenshots and QA-REPORT.md. Every result below comes from my own renders.

## Method and evidence files
- **Token pairs:** token_check.py was run on the spec (54 pairs) and on the shipped tokens.css combined with the spec's pair lines (qa-work/token-check-shipped.json).
- **Render checks:**
  - render_check.py logic was run against every page at all 5 widths (qa-work/render.json).
  - The original script only opens file:// paths, so I ran a copy, qa-work/render_check_http.py, patched only to accept http URLs. The original skill file is unchanged.
- **Interaction checks:** keyboard, aria, layout, reduced motion and no-JS checks are in qa-work/interact.py, interact.json, t2.py to t5.py and detail.py.
- **Text dumps for content checks:** qa-work/text-*.txt.
- **Screenshots in qa-shots/:**
  - Full pages: {home, demo, case-study, mispick-verification, investigation}-{1440,1024,768,390,320}.png
  - States: engine-connect-focus-1440.png, engine-decide-1440.png, engine-tab-focus-1440.png, hero-buttons-focus-1440.png, home-reduced-motion-1440.png, home-nojs-1440.png, nav-menu-open-390.png, investigation-flag-chip-selected-1440.png
  - Comparison: signal-live-demo-1280.png, the live Signal prototype, used to check that the card screenshot is real.

## Results

| ID | Item | Evidence | Result |
|---|---|---|---|
| Q1 | Spec tokens and pairs | token_check: 32 tokens, 54 of 54 pairs pass, 0 banned accents, 0 dash characters | PASS |
| Q2 | Shipped tokens match the spec | All 32 hex tokens in tokens.css are identical to the spec (diff is empty). Shipped tokens with the spec pairs: 54 of 54 pass | PASS |
| Q3 | Rendered text contrast, all pages and widths | render_check: 0 text fails on home, demo and investigation. Case study pages: 2 fails, both the decorative "·" span.meta-dot at 1.24:1 | PASS with follow-up F5 |
| Q4 | Non-token colors in shipped CSS | Only #fff (same as --surface) and #f5f5f7 (demo.css:10 and investigation.css:5 --color-surface-2, not a token) | Follow-up F6 |
| Q5 | Type scale, homepage | H1 measured 52 / 44.1 / 38.5 / 30.2 / 30px at 1440 / 1024 / 768 / 390 / 320, weight 500; body 17px; Satoshi rendered; nothing under 14px | PASS |
| Q6 | Type floor on extension pages (spec 3: nothing under 14px) | Smallest text: investigation 10.56px (span.ps-num 11.2, .ps-label 12, .bar-label 12, .zone-tag 12, .card-pill 12); case-study 11.2px (span.ba-tag "Before"/"After", .flow-num 12.8, .codecard-label 12.48, button.copy-btn 12, .meta-chip 13.1, .stack-role 13.1, code 13.1); demo 12px (.control-label 12, .seg 13, .warn 13, .footer-note 13, .footer-copy 12) | **FAIL (B5)** |
| Q7 | Case-study long reading size | Body paragraphs 18px with 30.6px line height (25 of 27 paragraphs) | PASS |
| Q8 | Spacing and grid | Side margins measured 40 / 40 / 32 / 20 / 16; capsule 1280 wide at 1440; bento columns 733 / 523 at 1440 (7 / 5) | PASS |
| Q9 | Horizontal overflow | 0px on all 5 pages at all 5 widths | PASS |
| Q10 | Nav capsule | Labels Work, Approach, Experience, About and Connect with real targets on every page (subpages point to /#...). No Resources. 64px tall at desktop; the Menu button below 900 is 44px tall. Menu at 390: aria-expanded flips, the label changes to "Close", 6 links are 48px tall each including Resume (PDF), and Escape closes the menu and returns focus to the Menu button (nav-menu-open-390.png) | PASS |
| Q11 | Hero | Eyebrow, H1, role line and intro match 7.1. Primary links to #work, secondary to #approach. Split at 1440 is about 44 / 56. Single column below 900 in the spec's order | PASS |
| Q12 | Proof strip layout | Three across at 768 (x = 32, 267, 501). Stacked at 390 and 320. Stacked in one column at 1440 and 1024 because style.css:51 overrides at min-width 900px | Deviation 1, follow-up F1 |
| Q13 | Proof strip content | "At Zoro since Aug 2023 / Support, escalations and complex cases", "94.1% QA average / Across 17 QA evaluations at Zoro", "Human-in-the-loop AI / Company-approved tools at work, reviewed by me". No "10+ years", no "Results-driven" | PASS |
| Q14 | Engine tablist aria | role tablist with aria-label "Resolution stages". 4 tabs with aria-controls and a roving tabindex (0 on the selected tab, -1 on the others). Panels have role tabpanel, aria-labelledby and tabindex 0, and inactive panels use hidden | PASS |
| Q15 | Engine keyboard | Arrow Right selects and focuses the next tab and its panel shows. End goes to tab 4, Arrow Right from 4 wraps to 1, Home goes to 1, Arrow Left from 1 wraps to 4. Tab moves focus into the visible panel | PASS |
| Q16 | Selected tab non-color cue | Selected: 2px solid #852D60 border (6.93:1 on its tint), label 700, filled #852D60 badge with a white number, aria-selected true. Unselected: 1px #E5DEE5, label 500, outlined badge (engine-connect-focus-1440.png) | PASS |
| Q17 | Tab layout and labels | 1024: labels break mid-word ("Investi gate", "Conne ct", "Improv e"), tabs 111px wide and 56px tall (home-1024.png). 320: "Investiga to" (home-320.png). Cause: style.css:81 `.stage-label { overflow-wrap: anywhere; }` plus the 4-column grid from 900px (style.css:72) | **FAIL (B1)** |
| Q18 | Engine scenario, reset, no-JS | The disclosure is a summary element with the "(illustrative)" label, and opening it shows the "Illustrative example..." line. Start over is aria-disabled with #766A79 text and a not-allowed cursor at the initial state, becomes enabled after a stage change, and resets to tab 1 with focus on tab 1. With no JS, all 4 stages render and the tablist stays hidden (home-nojs-1440.png) | PASS |
| Q19 | Engine content | Stages Investigate, Connect, Decide and Improve. Bodies match 7.3, with "actually" dropped from stage 1 (deviation 3, accepted, spec rev 2.2). Links to /investigation/ | PASS |
| Q20 | Reduced motion | With prefers-reduced-motion emulated: stage panel animation 0.001s with no transform; 0 .reveal elements hidden or translated; 0 animations in the method graphic; the icon nudge on hover is disabled (tokens.css:268 to 272) | PASS |
| Q21 | Working method graphic | "How I put AI to work" with Discover, Draft and verify, Approve and reuse; footer "Company-approved tools at work · Human review · Continuous improvement". Static, no internal names. At 1440 it is offset 48px right of the engine with a 24px gap and no overlap | PASS |
| Q22 | Primary and secondary buttons | Primary: #FCE5F1 fill, #C2337E edge, #352632 text at 600, NE arrow icon, 52px. Secondary: white fill, #857A88 edge (4.09:1 on white, 3.83:1 on canvas), #24202B text at 600, no icon. Secondary hover is #F4F0F5. Source says 1.5px; Chrome paints 1px at DPR 1, and the contrast still passes | PASS |
| Q23 | Focus-visible | Every focusable element on every page has a 2px ring; lowest ring contrast 6.8:1; none missing (render_check focus_no_ring 0). The ring sits outside the selected tab border (engine-tab-focus-1440.png, hero-buttons-focus-1440.png) | PASS |
| Q24 | Target size, homepage | Buttons, tabs, chips and menu links are 44px or more. Standalone text links are 27px tall (above the 24px AA minimum; spec 9 covers buttons, tabs, chips and menu links only) | PASS, follow-up F7 |
| Q25 | Target size, extension pages (spec 9: 44 x 44) | demo button.seg 34px, select.select 38px; investigation button.flag-chip 29px, input.spec-input 34px, button.reset-btn 28px, button.copy-btn 24px; case-study button.copy-btn 28px | **FAIL (B6)** |
| Q26 | Investigation flag chips state | No aria-pressed (or any state attribute) before or after a click. The selected cue is color only: fill changes to #FCE5F1, the 1px border goes from #E5DEE5 to #852D60, the dot changes color, and the weight stays 500 (investigation-flag-chip-selected-1440.png). Fails WCAG 1.4.1 and 4.1.2 | **FAIL (B2)** |
| Q27 | Demo mode toggle state | aria-pressed is present, but the visual cue is white (#FFFFFF) on #F5F5F7, 1.09:1, plus a soft shadow. Color only, below 3:1 (demo-1440.png) | **FAIL (B3)** |
| Q28 | Investigation inputs boundary | `.spec-input` border uses --color-border mapped to --border #E5DEE5: 1.17:1 on its own fill (#F4F0F5) and 1.32:1 on the white card. Editable fields are not identifiable (WCAG 1.4.11). The spec calls for 1.5px --edge-strong and 48px | **FAIL (B4)** |
| Q29 | Investigation playbook steps | The active step is shown only by number fill and label color (investigation.css:133 to 134), with no aria-current | **FAIL (B7)** |
| Q30 | Investigation scenario chips and view toggle | Selected: 2px #852D60, 700, aria-pressed or aria-selected true. Unselected: 1px #857A88 | PASS |
| Q31 | Extension page chrome | Capsule nav, "On this page" row, shared footer ("Customer operations and practical AI. Los Angeles, CA") on all 4 pages. Synthetic data notice present on /demo/ and /investigation/ | PASS |
| Q32 | Case-study 12.4 rail and summary rows | "On this page" is a static row, not a sticky left rail at 1200 and up. TL;DR is a card, but without labeled Problem, Role, Tools and Status rows | Deviation 2, follow-up F2 |
| Q33 | Content 13.4 strings | C1 "Senior Customer Support Specialist, Zoro" with "2026 to present" (plus "Current"). C2 "Escalations Specialist (stretch assignment), Zoro" with "Nov 2025 to Mar 2026". C3 "Customer Support Representative, Zoro" with "Aug 2023 to Oct 2025". C4 "Open Source / SaaS UX Research Fellow, Sauce Labs" with "2022 to 2023". C5 "Los Angeles, CA" in Connect and every footer. C6 exact match. C7, C8 and C9 exact. C10: no SunTrust. C11: "Illustration" caption | PASS |
| Q34 | Banned and private content | 0 matches on any page for: 10+ years, Results-driven, real-world, AI Experimentation, Second Brain, Chief of Staff, specialist agents, Notion, Grok, Roma, Cursor, Website Bot, Remote only, hybrid, Beverly | PASS |
| Q35 | Project framing | Signal: "A portfolio prototype built for an ApartmentIQ AI Operations Lead application exercise. Not employer work." The card is named "Practical AI workflows". The Resolve description matches the live site | PASS |
| Q36 | Dash and arrow characters | 0 em dashes, en dashes or arrows (U+2010 to 2015, U+2190 to 21FF and other arrow blocks) in visible text on all 5 pages, and none as characters or entities in HTML or JS | PASS |
| Q37 | Screenshots honest | Resolve uses resolve-thumb.jpg captioned "Illustration". Signal uses signal-review-queue.jpg captioned "Screenshot of the Signal prototype (synthetic data)". I confirmed it is a real capture: the live demo shows the same records (Cascade Residential Group, REC-001, Needs review, High confidence) in signal-live-demo-1280.png. No mockup UI is presented as real | PASS (see F8) |
| Q38 | banner.html | Still uses the old rose (#b76e79) and #fbfbfd. Not linked from any page, but it is in the repo root, so it would be served at /banner.html | Deviation 4, follow-up F3 |
| Q39 | Fonts | Satoshi 400, 500 and 700 load from api.fontshare.com, exactly as spec 3 allows. JetBrains Mono is self-hosted (OFL license included) | PASS (deviation 5 is not a deviation) |
| Q40 | Dark theme retired | Light theme only (color-scheme: light), no toggle found | PASS |

## Rulings on Website Bot's five known deviations
1. **Proof strip stacks at 900 and up:** not blocking (F1). At 1440 the intro column is about 566px. Three items across would wrap each caption to three lines, and the stacked list reads cleanly at 768 to 1440. It is still a departure from the approved image, so try three across at 1200 and up and keep whichever reads better. I'll judge it on re-QA. The spec is unchanged for now.
2. **No case-study sticky rail or summary rows:** not blocking (F2). Navigation works through the "On this page" row, and nothing fails accessibility or content checks. Build both in the next pass.
3. **"actually" dropped from stage 1:** accepted. Recorded in the DESIGN.md rev 2.2 change log, and 7.3 is updated.
4. **banner.html in old rose:** not blocking (F3). It is unlinked and its restyle waits on decision D6. Leave it out of the deploy package, or accept that /banner.html stays reachable.
5. **Satoshi from Fontshare:** not a deviation. Spec 3 specifies Fontshare. Self-hosting is optional later.

## Required fixes (blocking)
1. **B1 Engine tab labels break mid-word (1024, 320).**
   - style.css:81: change `.stage-label` to `overflow-wrap: normal; word-break: normal; hyphens: none;`.
   - style.css:72: change the 4-column rule to `@media (min-width: 1200px)`.
   - Add `@media (max-width: 359px) { .stage-tabs { grid-template-columns: 1fr; } }`.
   - Spec 7.3 and 11, rev 2.2.
2. **B2 Flag chips have no state semantics and use a color-only cue.**
   - investigation.js:311: render `aria-pressed="true|false"` and update it on click (line 313).
   - investigation.css:204 to 212, unselected `.flag-chip`: 1.5px solid var(--edge-strong), var(--surface) background.
   - `.flag-chip.is-on`: 2px solid var(--accent-strong), font-weight 700, and a check icon (SVG, aria-hidden) in place of the dot.
   - min-height 44px.
   - Spec 9, filter chip row.
3. **B3 Demo mode toggle cue.**
   - demo.css:152 to 158, `.seg.active`: var(--rose-tint) background, 2px solid var(--accent-strong), font-weight 700.
   - Unselected `.seg`: 1.5px solid var(--edge-strong) or a 1.5px edge-strong group border.
   - min-height 44px, font-size 1rem.
   - Spec 9, stage tab selected state, and 12.3.
4. **B4 Investigation input boundary.**
   - investigation.css:186, `.spec-input`: 1.5px solid var(--edge-strong), min-height 48px, font-size 0.9375rem or more.
   - Better: map `--color-border` at investigation.css:9 to var(--edge-strong) for controls and keep var(--border) only for card edges.
   - Spec 12.3.
5. **B5 Text under 14px on the extension pages.**
   - Raise every screen text size to at least 0.875rem. Simplest: in demo/demo.css, case-study/case-study.css and investigation/investigation.css, set the local `--text-xs` and any fixed sizes to at least 0.875rem.
   - Affected selectors:
     - case-study: .meta-chip, .meta-dot, .flow-num, .codecard-label, .copy-btn, code, .ba-tag, .stack-role
     - demo: .control-label, .seg, .warn, .footer-note, .footer-copy
     - investigation: .bar-label, .ps-num, .ps-label, .zone-tag, .card-pill, .flag-chip, .cmp-val, .diff-block
   - Re-check for overflow at 320 afterward.
   - Spec 3.
6. **B6 Control targets under 44px on the extension pages.**
   - min-height 44px on:
     - demo: .seg, .select
     - investigation: .flag-chip, .reset-btn, .copy-btn
     - case-study: .copy-btn
   - min-height 48px on investigation .spec-input.
   - Spec 9 (targets) and 12.3 (inputs 48px).
7. **B7 Playbook steps active state is color only.**
   - investigation.js, wherever `is-active` is set on `.playbook-steps li`: also set `aria-current="step"`.
   - investigation.css:133 to 134: add font-weight 700 to the active `.ps-label`, and a 2px solid var(--accent-strong) ring on the active `.ps-num`.
   - Spec 2.2.

## Follow-ups (not blocking)
- **F1:** Proof strip three across at 1200 and up, as a trial (ruling 1). style.css:51.
- **F2:** Case-study sticky "On this page" rail at 1200 and up with aria-current, plus labeled TL;DR rows (Problem, Role, Tools, Status). Spec 12.4.
- **F3:** banner.html: exclude it from the deploy package, or restyle it under D6.
- **F4:** Optionally self-host Satoshi later (license check first).
- **F5:** case-study `span.meta-dot` "·" (1.24:1): add aria-hidden="true" and color it var(--ink-secondary), or use the CSS gap only.
- **F6:** Replace #f5f5f7 (demo.css:10, investigation.css:5 --color-surface-2) with var(--surface-sunken).
- **F7:** Optionally add vertical padding to standalone text links on the homepage (27px tall now) to reach 44px.
- **F8:** FYI for Janackeh: the real Signal screenshot shows the synthetic record's source label "Zendesk". It is prototype data, not a claim about her experience, but Career Facts says never to list Zendesk. Crop that label out of the capture if she prefers.

## Not tested
- Safari, iOS, Firefox or a physical device.
- A VoiceOver or NVDA pass (aria was checked from the DOM only).
- 200% text zoom and 400% browser zoom (320px reflow was tested).
- Lighthouse and axe (Website Bot's numbers not re-verified).
- Hover and pressed screenshots for every control (checked by computed style on the secondary button only).
- External link status.

## Fix count in this loop
0 build fixes by Design Style (QA only). 1 spec correction: rev 2.2, sections 7.3, 11 and 14. token_check rerun: 54 of 54 pass, 0 dash characters.

---

# Round 2 (re-QA)

**Verdict: PASS WITH FOLLOW-UPS.** All 7 blockers (B1 to B7) are fixed, and nothing that passed in round 1 has regressed. No blocking issues remain, so design QA no longer blocks release. Release still depends on Website Bot's other release criteria and on her separate deploy authorization, as defined in the release plan.
**Run:** Nov 28, 2026, about 11:15 to 11:40 PM PT, by Design Style.
**Build tested:** PR #2 at HEAD a03522fb14959286472f620721b858af418611e3 (the PR head and the local HEAD match; the tree is clean). The fixes are in c736736. a03522f changes only README.md. Served by http://localhost:8765 from /workspace/website/janackeh-me.
**Spec:** DESIGN.md rev 2.2, plus rev 2.3 notes added after this round (accepted tab padding and the 1.5px edge ruling).
**Widths:** 1440, 1200, 1199, 1024, 768, 390, 360 and 320 (900 tall, DPR 1, headless Chrome).
**Not relied on:** Website Bot's release/qa/ evidence and QA-REPORT.md rows 30 to 37. All results below are from my own renders.
**Evidence:**
- qa-work/r2/: render.json, interact.json, b.json, token-check.json, text-*.txt, plus the scripts interact.py, b.py and detail.py.
- qa-shots/round2/:
  - Full pages: {home, demo, case-study, mispick-verification, investigation}-{8 widths}.png
  - Engine tabs at every width: engine-tabs-{w}.png
  - Fix close-ups: investigation-flags-1440.png and -360.png, investigation-steps-1440.png and -360.png, investigation-inputs-1440.png and -360.png, demo-seg-1440.png, -390.png and -320.png
  - Regression shots: focus, nav and reduced-motion images

## Blocker re-check

| ID | Fix | Evidence (round 2) | Result |
|---|---|---|---|
| B1 | Engine tab labels | `.stage-label` overflow-wrap is now normal. At every width, every label is 1 line, label scrollWidth equals clientWidth, and every tab is 44px tall. Rows: 1 at 1440 and 1200; 2 x 2 at 1199, 1024, 768, 390 and 360; 1 column at 320. Narrowest room left after "Investigate": 17px at 1200 and 360 (engine-tabs-1200.png, engine-tabs-360.png) | PASS |
| B2 | Flag chips | aria-pressed starts "false" and becomes "true" on click and on Space (focus stays on the chip). Selected: #FCE5F1 fill, 2px #852D60 border, weight 700, check icon. Unselected: white fill, #857A88 border, weight 500, dot. 44px tall, 14px text (investigation-flags-1440.png) | PASS |
| B3 | Demo mode toggle | Selected: aria-pressed true, #FCE5F1 fill, 2px #852D60 border, weight 700. Unselected: white fill, #857A88 border, weight 500. 16px text; 44px tall at 1440, 48px at 390 (demo-seg-1440.png) | PASS |
| B4 | Investigation inputs | `.spec-input` has a #857A88 border on white (4.09:1), is 48px tall with 15px text, at every width (investigation-inputs-1440.png) | PASS |
| B5 | Text floor | render_check min font is 14px on all 5 pages at all 8 widths (round 1: 10.56 to 12px) | PASS |
| B6 | Target sizes | Every button, chip, select and input is 44px or more at all widths: copy-btn 44, reset-btn 44, seg 44 to 70, select 44, spec-input 48. The only items under 44px are inline text links (exempt) and 3 demo and investigation footer links that are 22px tall. Those are spaced 24px or more apart horizontally, so they meet the 2.5.8 spacing exception (see F11) | PASS |
| B7 | Playbook steps | Active steps get aria-current="step", label weight 700 (inactive 500), and a 2px #852D60 ring on the number. Inactive steps have no aria-current (investigation-steps-1440.png) | PASS |

## Website Bot's notes
1. **Tab padding trimmed by 2 to 3px and badge gap by 2px:** accepted. All labels fit on one line, and the targets stay 44px. Recorded in DESIGN.md rev 2.3.
2. **1.5px edges paint as 1px at DPR 1:** accepted, so no need for 2px. WCAG 1.4.11 sets a contrast requirement, not a width requirement. #857A88 measures 4.09:1 on white and 3.83:1 on canvas, and #C2337E 4.83:1. At DPR 2 and above, 1.5px renders as 1.5px. The selected states that carry meaning already use 2px. Recorded in rev 2.3.
3. **Proof strip reverted to stacked:** stays a follow-up (F1). The stacked version still reads cleanly at 1199 and 1440 (home-1199.png, home-1440.png).
4. **banner.html out of the deploy ZIP:** confirmed. 0 matches for banner in release/janackeh-me-redesign.zip, and `sha256sum -c` passes. F3 is closed for the deploy, though the file is still in the repo.

## Regression on round 1 passes

| ID | Item | Evidence | Result |
|---|---|---|---|
| R1 | Tokens and pairs | Spec: 32 tokens, 54 of 54 pairs pass. Shipped tokens.css with the spec pairs: 54 of 54. tokens.css is unchanged since 86bef9b. 0 banned accents | PASS |
| R2 | Rendered contrast | render_check: 0 text fails on every page at every width (the round 1 meta-dot failure is fixed: aria-hidden true, #514958) | PASS |
| R3 | Non-token colors | Only #fff (same as --surface) remains. #f5f5f7 is gone from demo.css and investigation.css (F6 closed) | PASS |
| R4 | Homepage type and layout | H1 52 / 48 / 48 / 44.1 / 38.5 / 30.2 / 30 / 30px across the 8 widths; body 17px; Satoshi. Hero split, Working method offset and bento unchanged | PASS |
| R5 | Overflow | 0px on all 5 pages at all 8 widths | PASS |
| R6 | Nav | Same labels and targets on every page. At 390 the menu works: aria-expanded flips, 6 links at 48px each, Escape closes and returns focus to Menu (nav-menu-open-390.png) | PASS |
| R7 | Engine aria and keyboard | tablist, roving tabindex, Arrow, Home and End with wrap; Tab moves into the panel; selected cue is a 2px #852D60 border, weight 700 and a filled badge; Start over is aria-disabled at the start and resets with focus on tab 1 | PASS |
| R8 | Graphics and reduced motion | Under reduced motion: stage animation 0.001s with no transform, 0 reveal elements hidden or moved, 0 method animations. Method graphic copy unchanged | PASS |
| R9 | Buttons and focus | Primary and secondary styles unchanged. Every focusable has a ring; lowest ring contrast 6.8:1 | PASS |
| R10 | 13.4 strings | C1 to C11 each found exactly, including C6. "Los Angeles, CA" appears in Connect and every footer. No SunTrust | PASS |
| R11 | Banned and private terms | 0 on all 5 pages (same list as Q34, plus "Escalation Specialist" and "Open Source Fellow") | PASS |
| R12 | Dash and arrow characters | 0 in visible text on all pages at all widths, and 0 in HTML and JS source (characters and entities) | PASS |
| R13 | Framing and screenshots | Signal framing, "Practical AI workflows", "Decide", "How I put AI to work" and the "Illustration" caption all present; Signal screenshot caption unchanged. Stage 1 now reads "clarify what happened." | PASS |
| R14 | Homepage nice-to-haves | Standalone text links are now 44px tall (F7 closed). Case-study meta dot fixed (F5 closed) | PASS |

## Follow-ups (not blocking)
- **F1:** Proof strip three across at 1200 and up, as a trial. Open.
- **F2:** Case-study sticky "On this page" rail at 1200 and up, plus labeled TL;DR rows (spec 12.4). Open.
- **F3:** banner.html: excluded from the deploy. Restyle under D6 later or delete it from the repo. Open, low.
- **F4:** Optionally self-host Satoshi. Open, optional.
- **F8:** The "Zendesk" label in the real Signal screenshot. FYI for Janackeh. Open.
- **F9 (new):** At 320 the two demo mode pills wrap to 3 lines each ("Full / summary / (v1)", 68 to 70px tall). Usable and readable, but awkward. Stack them full width below 360px (demo.css `.segmented` flex-direction column, `.seg` width 100%). demo-seg-320.png.
- **F10 (new):** At 360 the investigation "Received" inputs sit beside their labels, so the values are cut off inside the field ("LEESON C4D17FK"). The field still scrolls and can be edited. Put the label above the input below 480px. investigation-360.png.
- **F11 (new):** Demo and investigation footer links ("Read the case study", "README", "View on GitHub") are 22px tall. They pass through the spacing exception, but padding them to 44px would match her standard.
- **Closed this round:** F5, F6, F7.

## Not tested (unchanged from round 1)
- Safari, iOS, Firefox or a physical device.
- Screen reader.
- 200% and 400% zoom.
- Lighthouse and axe.
- External link status.

Fix count this round: 0 build fixes by Design Style. 1 spec note (rev 2.3: header and change log). token_check: 54 of 54 pass, 0 dash characters.

# Polish PR #3

**Verdict: FAIL (2 small blockers, both one-line CSS fixes).** Every claimed fix works: F1, F3, F9, F10 and F11 pass, and F2 is built and keyboard accessible. The new case-study contents control adds two spec misses: rail links are 40px tall at 1200 and up, and below 1200 the current link is marked by a tint alone. Nothing else regressed. Once P1 and P2 are fixed this becomes PASS WITH FOLLOW-UPS, with no full re-run needed (a spot check of the two case-study pages at 1440 and 390 is enough).
**Run:** Nov 28 to 29, 2026, about 11:45 PM to 12:05 AM PT, by Design Style.
**Build tested:** https://github.com/janackeh/janackeh-me/pull/3, branch polish/2026-11-post-launch, head c2e61e1 (local HEAD matches the PR head), based on master a0c8e6b. Commits: 889bc9b (F1), 8ef4312 (F2), 6e35837 (F9, F10, F11), c2e61e1 (F3 and README). Served by http://localhost:8765 from /workspace/website/janackeh-me.
**Spec:** DESIGN.md rev 2.3 (rev 2.4 notes added after this round, see section 14).
**Widths:** 1440, 1200, 1199, 1024, 768, 390, 360 and 320 (900 tall, DPR 1, headless Chrome), plus 479, 480 and 359 for the breakpoint checks.
**Not relied on:** Website Bot's release/polish/ evidence and QA-REPORT.md. All results below are from my own renders.
**Evidence:**
- qa-work/p3/: render.json, interact.json, b.json, f.json, token-check.out, text-*.txt, and the scripts f.py, cur.py, seg.py, interact.py and b.py.
- qa-shots/polish/:
  - Full pages: {home, demo, case-study, mispick-verification, investigation}-{8 widths}.png
  - F1: F1-hero-1440.png, F1-hero-1200.png, F1-hero-1199.png
  - F2: F2-rail-case-study-1440.png and -1200.png, F2-rail-case-study-mispick-verification-1440.png and -1200.png, F2-disclosure-closed-focus-*.png, F2-disclosure-open-*.png, F2-disclosure-current-1024.png and -390.png
  - F9: F9-seg-390.png, -360.png, -359.png, -320.png
  - F10: F10-inputs-*.png, F10-inputs-360-view.png
  - F11: F11-footerdemo-320.png, F11-footerinvestigation-320.png
  - Regression: engine-tabs-{w}.png, focus, nav and reduced-motion shots

## Claimed fixes

| ID | Claim | Evidence | Result |
|---|---|---|---|
| F1 | Proof strip three across at 1200 and up | At 1440 the three items sit at x = 80, 486, 865 in one row under both hero columns (y 958); at 1200 x = 40, 393, 718. Each item is 44px tall and every title and caption is 1 line ("Company-approved tools at work, reviewed by me" fits at 1200). 1px --border dividers between items and above the strip (decorative layout rules). At 1199 it stays stacked, as specified. Reading order stays intro, CTAs, proof, graphics; `.hero-intro` has no role or label, so display: contents drops nothing. The strip is below the fold at 1440 x 900, which is fine (F1-hero-1440.png, F1-hero-1200.png) | PASS |
| F2 | Case-study sticky rail at 1200 and up, disclosure below | Both case-study pages. At 1440 and 1200 the rail is sticky (top 104px), 0 overlaps with content at any scroll position, aria-current moves TL;DR, Workflow, Prompt, Before and after, Metrics in order, with a 2px #852D60 bar and weight 700 on the current item. Tab order: skip link, nav, rail links, then content. Below 1200 (1199, 1024, 390): native details and summary, closed by default with JS, open without JS. Summary is 44px tall, focus ring 2px #6040A0, Enter toggles, and the accessibility tree reports expanded false then true. Choosing a link closes the disclosure and jumps to the section. But rail links are 40px tall (P1), and below 1200 the current link is shown by a tint alone (P2). Also see F12 | FAIL (P1, P2) |
| F3 | banner.html deleted | Not in the tree at c2e61e1 (deleted in 301b135 on this branch). No page links to it | PASS |
| F9 | Demo mode pills full width below 360 | At 359 and 320 both pills are full width (261px and 222px), 44px tall, one line each, aria-pressed unchanged. At exactly 360 they still wrap to 3 lines ("Full / summary / (v1)", 70px tall), and to 2 lines at 390. The fix matches my round 2 wording ("below 360px"), so it passes; the 360 case is my miss and is now follow-up F9b (F9-seg-*.png) | PASS |
| F10 | Investigation Received labels above inputs below 480 | At 479, 390, 360 and 320 every label sits 6px above its input, inputs are full width (397, 308, 278, 238px) and 48px tall, and every value fits ("LEESON C4D17FK39C" no longer cut off). At 480 the side-by-side layout returns with the value fitting in a 218px field (F10-inputs-360-view.png) | PASS |
| F11 | Footer links 44px | Every footer link on all 5 pages is 44px tall at 1440, 390 and 320 ("Read the case study", "README", "View on GitHub", nav links, LinkedIn, GitHub, Resume). render_check targets under 44px on demo and investigation dropped from 4 to 1 (the wordmark, 42px, unchanged since round 1 and accepted) | PASS |

## Blockers

- **P1: Case-study rail links are 40px tall at 1200 and up** (6 links on /case-study/, 7 on /case-study/mispick-verification/, each 200 x 40). This passes WCAG 2.5.8 but misses her 44px standard, which every other control on the site now meets (B6). Fix in case-study/case-study.css, inside `@media (min-width: 1200px)`: change `.cs-toc a { ... min-height: 40px; }` to `min-height: 44px;`.
- **P2: Below 1200 the current contents link is marked by a tint alone.** `.cs-toc a[aria-current="true"]` gets #FCE5F1 fill and #352632 text, at the same weight (600) as the other links, with no border or underline (F2-disclosure-current-390.png). Spec 2.2 says tints never show state alone (same class of issue as B2, B3 and B7). Fix in case-study/case-study.css, outside the media query: `.cs-toc a[aria-current="true"] { background: var(--rose-tint); color: var(--rose-ink); font-weight: 700; box-shadow: inset 0 -2px 0 var(--accent-strong); }`. The 1200 and up rule already overrides background, color and weight; add `box-shadow: none;` there so the rail keeps only its left bar.

## Acceptable follow-ups (judged as asked)
- **F2 summary rows:** the labeled TL;DR rows (Problem, Role, Tools, Status) need new copy, so they wait for her content. Accepted as a follow-up.
- **F4:** self-hosting Satoshi stays optional. Accepted as a follow-up.

## Signal screenshot (F8)
- Cropped, and the "Zendesk" label is gone. The crop was made on master in 2ea2c44 ("Signal screenshot cropped to remove the synthetic 'Zendesk' source label"), so master a0c8e6b, this branch and the live site all carry the same file (git blob d37897e, sha1 59ce3d84; the live https://janackeh.me/assets/signal-review-queue.jpg matches byte for byte). The image is 1000 x 537 (was 1000 x 584 at 86bef9b); the img tag width and height were updated to match. I viewed the file: the top row with the source label is removed, and no other content changed. This PR does not touch the image. F8 closed.

## Regression

| ID | Item | Evidence | Result |
|---|---|---|---|
| P-R1 | Tokens and pairs | tokens.css unchanged since a0c8e6b. Shipped tokens with the spec pairs: 32 tokens, 54 of 54 pairs pass, 0 dash or arrow characters, 0 banned accents. New CSS uses only existing tokens: rail bar #852D60 on canvas 7.73:1, disclosure current #352632 on #FCE5F1 11.95:1, summary chevron in --ink | PASS |
| P-R2 | Rendered contrast | render_check: 0 text fails on all 5 pages at all 8 widths | PASS |
| P-R3 | Overflow | 0px on all 5 pages at all 8 widths | PASS |
| P-R4 | Text floor | Minimum 14px on all 5 pages at all 8 widths | PASS |
| P-R5 | Targets | Unchanged from round 2 except: demo and investigation footer links now 44px (F11), and the new rail links at 40px (P1). Remaining items under 44px are inline text links (exempt) and the 42px wordmark (accepted in round 2) | FAIL (P1 only) |
| P-R6 | Focus | Every focusable has a visible ring on every page and width; lowest ring contrast 6.8:1. New summary control: 2px #6040A0 outline | PASS |
| P-R7 | Reduced motion | Same results as round 2: no transforms, no hidden reveal elements, no method animations. The new contents control adds no motion and scroll-behavior stays auto | PASS |
| P-R8 | Engine tabs | Identical to round 2 at all 8 widths: labels 1 line, 44px, one row at 1200 and up, 2 x 2 from 360 to 1199, one column at 320; roving tabindex, arrows, Home, End and Start over unchanged | PASS |
| P-R9 | Homepage layout | Only change is F1 at 1200 and up (the bento starts about 110px lower at 1440 and 1200 because the strip now sits under both columns). Below 1200 the layout is unchanged | PASS |
| P-R10 | 13.4 strings | C1, C3 to C11 found exactly. C2 differs from the spec, see F13 (this came from master 2ea2c44, not this PR). "Los Angeles, CA" in Connect and every footer. No SunTrust, no "10+" | PASS for this PR (F13 open) |
| P-R11 | Dash and arrow characters | 0 in visible text on all pages and widths, and 0 in shipped HTML, CSS and JS source | PASS |
| P-R12 | Private names | 0 matches for Zendesk, real ticket or order numbers, or employee names. Both case studies keep their "illustrative" notices | PASS |
| P-R13 | Framing | Signal framing, "Practical AI workflows", "Decide", "How I put AI to work", "Illustration" caption and Stage 1 "clarify what happened" all present | PASS |

## Follow-ups (not blocking)
- **F2 rows:** labeled TL;DR rows, waiting on copy. Open.
- **F4:** optional Satoshi self-host. Open.
- **F9b (new):** At 360 to about 399 the demo mode pills still wrap to 2 or 3 lines. Change the demo.css breakpoint from `@media (max-width: 359px)` to `@media (max-width: 399px)`. Spec 12.3 now says this (rev 2.4).
- **F12 (new):** Below 1200, choosing a contents link closes the disclosure while that link still has focus, so focus falls to the body. The next Tab does continue from the target section (Chrome moves the starting point), so this is not a WCAG failure, but screen reader users lose their place. Fix in case-study.js, in the link click handler: after closing, focus the target, for example `var t = document.getElementById(a.getAttribute('href').slice(1)); if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }`. Skip this for the "Try the demo" link, which goes to another page.
- **F13 (new, content, not this PR):** master 2ea2c44 changed C2 to "Escalation Specialist (stretch assignment), Zoro" to match the shipped /resume.pdf. Spec 13.4 C2 says "Escalations Specialist", from Career Facts and the job-packet resume, and round 2 listed "Escalation Specialist" as a banned variant. Both resumes exist, and they disagree. Needs Chief Of Staff to confirm this was their decision. Then I update 13.4 C2. It is still pending her confirmation on Sun Nov 29 either way.
- **Closed this round:** F1, F3, F8, F9 (as specified), F10, F11.

## Not tested (unchanged)
- Safari, iOS, Firefox or a physical device.
- Screen reader (the accessibility tree was checked for the summary's expanded state only).
- 200% and 400% zoom.
- Lighthouse and axe.
- External link status.

Fix count this round: 0 build fixes by Design Style. Spec rev 2.4 notes in 12.3, 12.4 and 14. token_check: 54 of 54 pass, 0 dash characters.
