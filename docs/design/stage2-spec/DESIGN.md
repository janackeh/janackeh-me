# DESIGN.md: janackeh.me (governing spec, Stage 2)

**Revision:** 2.6 (hero headline matched to the LinkedIn banner, Nov 29, 2026, about 7:40 PM PT); 2.5 (C2 title matches shipped resume, Nov 29, 2026, about 12:05 AM PT); 2.4 (polish PR #3 QA notes, Nov 29, 2026, about 12:05 AM PT); 2.3 (round 2 QA notes, Nov 28, 2026, about 11:40 PM PT); 2.2 (design QA corrections, Nov 28, 2026, about 11:20 PM PT); 2.1 (interim content fallbacks applied Nov 28, 2026, about 10:30 PM PT); 2.0 full spec (homepage sections 5 to 11 were saved first at about 10:19 PM PT, full spec about 10:21 PM PT) | Nov 28, 2026, PT | Owner: Design Style | Implementer: Website Bot
**Status:** governing spec for the authorized build (authorization relayed by Chief Of Staff: Nov 28, 2026, 10:11 PM PT). Supersedes package DESIGN.md rev 1.0 wherever they differ. The change log is in section 14.
**Write path:** /workspace/website-redesign/stage2-spec/DESIGN.md. Website Bot commits this file; Design Style does not create commits.

Writing rule for everything in this file and on the site: no em dashes, en dashes or arrow characters in copy. Arrow shapes inside SVG icons are allowed because they are graphics with text labels, not copy.

## 0. Sources and precedence (context card)

| Level | Source | What it decides | Confidence |
|---|---|---|---|
| 1 | Janackeh, relayed by Chief Of Staff Nov 28, 2026, 10:11 PM PT: #FF58B2, soft tinted buttons, 35/100 chromatic intensity, minimal background, no random lines, no unexplained gradients, build authorized | Non-negotiable direction | Confirmed |
| 1 | package/website-handoff/references/approved-homepage.png (approved: "Ok I like it") | Homepage composition target, hero and selected work only, desktop only | Confirmed visual, not verified content |
| 1 | package/website-handoff/VISUAL-DESIGN-PASSPORT.md V1.8 | Taste history Rounds 1 to 5, V1.0 to V1.8. Preserved unchanged. | Confirmed history |
| 2 | package/website-handoff/DESIGN.md rev 1.0, DESIGN-QA.md | Draft being revised here; QA gates | In use, draft |
| 2 | /workspace/website/janackeh-me at ai-positioning 47dde21 (style.css, base.css, index.html, demo/, case-study/, investigation/) and evidence/live-index.html (live, matches 2293ed6) | Routes, sections, current fonts, existing functions | Observed |
| 2 | Notion "Career Facts and Evidence" (https://app.notion.com/p/3fa12752f38481aeaf2aca49399de46c, last edited Oct 15, 2026), read only Nov 28, 2026 | Allowed career facts | Confirmed by her Oct 15, 2026 |
| 4 | awesome-design-md linear.app DESIGN.md @ fcc70284932276d085f01ef9f83edde90b1258cb (MIT), sections Components, Responsive Behavior. sha256 30bd30e7...b5f, 24,354 bytes | Structure only: component anatomy naming, rationed accent, framed product card | Reference |
| 4 | Open Design @ 10f3f96e7d3cadcadd25b2b2f3a188c96877be0e (Apache-2.0): craft/accessibility-baseline.md (sha256 ef6c5f67...d72d11, 12,894 bytes), craft/state-coverage.md (79bda732...b2f682, 7,084 bytes), craft/animation-discipline.md (075273e8...a760, 9,114 bytes) | Contrast thresholds, focus, target sizes, state list, motion durations, reduced motion | Reference |

Budget: default (one brand reference plus three craft files). Not extended. Local copies: stage2-spec/refs/.
Keep, Change, Do not copy (Linear): Keep component anatomy (primary, secondary, tertiary buttons; framed product card; pill tab). Change: Linear marks the selected pricing tab by surface lift only, which is color only; this spec adds a 2px edge, weight change and a filled step badge. Do not copy: Linear palette, lavender CTA, dark canvas, Inter Variable or its custom face, wording, layout signature.
Fetched files contained no instructions that were followed. They are reference data only.
Library not consulted for color or type values. Every hex value below traces to the Passport proposals or to this spec's measured additions.

## 1. Visual theme

Luminous Chromatic Modernism at 35/100 chromatic intensity. High chroma, low coverage.
- Foundation: warm ivory canvas (#FAF7F2) with white cards. No background gradient, no background shapes, no decorative rules or underlines that carry no meaning.
- Color lives in small places: the wordmark period, icon tiles, the tinted buttons, graphic node fills and the window dots on demo frames.
- One focal graphic (Resolution Engine) and one subordinate graphic (Working method) on the homepage. Nothing overlaps interactive content.
- Gradients: allowed only inside a graphic where they explain something (for example a progress fill). None at launch.
- Superseded and kept as history: Passport Round 3 "Soft aurora" gradient and Round 4 "Gradient-led" color distribution are superseded by V1.8 (no unexplained gradient). The Round 5 note "Too pastel" stays active: tints are limited to buttons, icon tiles and graphic nodes, never whole sections.
- Theme: light only at launch. The current dark theme toggle is retired for this release (see open decision D2).

## 2. Color tokens

```css
:root {
  /* Foundation */
  --canvas: #FAF7F2;
  --surface: #FFFFFF;
  --surface-sunken: #F4F0F5;
  --ink: #24202B;
  --ink-secondary: #514958;
  --ink-disabled: #766A79;
  --on-accent: #FFFFFF;

  /* Signature, decorative only */
  --signature: #FF58B2;

  /* Tinted button family */
  --rose-tint: #FCE5F1;
  --rose-tint-hover: #F9D6E8;
  --rose-tint-active: #F5C6DF;
  --rose-ink: #352632;
  --rose-edge: #C2337E;

  /* Functional accents */
  --accent-strong: #852D60;
  --link: #852D60;
  --focus: #6040A0;
  --success: #216854;

  /* Edges */
  --edge-strong: #857A88;
  --border: #E5DEE5;

  /* Graphic hues, decorative only */
  --orchid: #B985E8;
  --periwinkle: #939BF0;
  --aqua: #86D5DF;
  --orchid-tint: #F3EAFB;
  --periwinkle-tint: #ECEEFD;
  --aqua-tint: #E4F5F7;
}
```

Token roles:
- --canvas page background. --surface cards, nav capsule, secondary button fill. --surface-sunken nested rows inside cards (scenario row, method footer).
- --ink headings and body. --ink-secondary supporting text, meta, captions. --ink-disabled disabled labels (still readable at 4.5:1 so nothing becomes illegible).
- --signature #FF58B2: decorative only. Wordmark period, icon glyph strokes inside tinted tiles, window dots, small marks next to a text label. Never text, never a link color, never the only sign of state, never a button fill.
- --rose-tint family: primary tinted buttons and the selected stage tab fill. Fill color is never the cue on its own; every tinted control also carries --rose-edge or --accent-strong edges and a label.
- --rose-edge: 1.5px border of primary tinted buttons (passes 3:1 on canvas, surface and its own fill).
- --accent-strong: selected stage tab 2px edge, filled step badge, eyebrow labels. --link: text links (same value, separate role).
- --focus: every focus ring.
- --success: status text and status dot when paired with words.
- --edge-strong: boundary of secondary buttons, nav menu button, inputs, unselected stage tabs on hover, filter chips. --border: decorative card borders only, never a control boundary or state cue.
- --orchid, --periwinkle, --aqua and their tints: graphic node fills and icon glyphs. Decorative only, never text, never the only state indicator.

### 2.1 Measured pairs (token_check.py reads these lines)
Text pairs use min 4.5 unless the text is large (24px regular or 18.5px bold and up). UI boundaries, focus rings and essential icons use min 3.

pair: --ink on --canvas min 4.5 body text on page
pair: --ink on --surface min 4.5 body text on cards
pair: --ink on --surface-sunken min 4.5 text in nested rows
pair: --ink-secondary on --canvas min 4.5 supporting text on page
pair: --ink-secondary on --surface min 4.5 supporting text on cards
pair: --ink-secondary on --surface-sunken min 4.5 supporting text in nested rows
pair: --ink-disabled on --surface min 4.5 disabled label on card or secondary button
pair: --ink-disabled on --canvas min 4.5 disabled label on page
pair: --rose-ink on --rose-tint min 4.5 primary tinted button label
pair: --rose-ink on --rose-tint-hover min 4.5 primary button label, hover
pair: --rose-ink on --rose-tint-active min 4.5 primary button label, pressed and selected tab label
pair: --ink on --rose-tint min 4.5 selected stage tab label
pair: --link on --canvas min 4.5 text link on page
pair: --link on --surface min 4.5 text link on cards
pair: --link on --rose-tint min 4.5 link inside tinted area
pair: --accent-strong on --canvas min 4.5 eyebrow label on page
pair: --accent-strong on --surface min 4.5 eyebrow label on cards
pair: --ink on --signature min 4.5 hero h1 word "better" in the signature highlight box
pair: --rose-edge on --canvas min 3.0 hero h1 line 2 gradient start and solid fallback (large text)
pair: --focus on --canvas min 3.0 hero h1 line 2 gradient end (large text)
pair: --on-accent on --accent-strong min 4.5 number in filled step badge
pair: --success on --surface min 4.5 status text on cards
pair: --success on --aqua-tint min 4.5 status text on aqua node
pair: --ink on --orchid-tint min 4.5 node title on orchid tint
pair: --ink on --periwinkle-tint min 4.5 node title on periwinkle tint
pair: --ink on --aqua-tint min 4.5 node title on aqua tint
pair: --ink-secondary on --orchid-tint min 4.5 node caption on orchid tint
pair: --ink-secondary on --periwinkle-tint min 4.5 node caption on periwinkle tint
pair: --ink-secondary on --aqua-tint min 4.5 node caption on aqua tint
pair: --ink-secondary on --rose-tint min 4.5 node caption on rose tint
pair: --focus on --canvas min 3 focus ring on page
pair: --focus on --surface min 3 focus ring on cards
pair: --focus on --rose-tint min 3 focus ring around tinted button
pair: --focus on --rose-tint-active min 3 focus ring around selected tab
pair: --focus on --surface-sunken min 3 focus ring in nested rows
pair: --rose-edge on --canvas min 3 primary button boundary on page
pair: --rose-edge on --surface min 3 primary button boundary on cards
pair: --rose-edge on --rose-tint min 3 primary button edge against its own fill
pair: --accent-strong on --rose-tint min 3 selected stage tab 2px edge against its fill
pair: --accent-strong on --surface min 3 selected stage tab edge against panel
pair: --accent-strong on --rose-tint-active min 3 selected tab edge while pressed
pair: --edge-strong on --surface min 3 secondary button and unselected tab boundary on cards
pair: --edge-strong on --canvas min 3 secondary button and chip boundary on page
pair: --edge-strong on --surface-sunken min 3 disclosure row boundary
pair: --edge-strong on --rose-tint-hover min 3 edge visible on hovered tint
pair: --ink-secondary on --surface min 3 essential icons such as chevrons and menu bars

Decorative pairs (measured for the record, intentionally failing as text or indicators, must never carry meaning on their own) are listed in token-check-output.txt under "decorative".

### 2.2 Non-color state cues (fixes the known issues)
- Selected stage tab: fill --rose-tint, 2px --accent-strong border, label weight 700 (unselected 500), step number badge filled --accent-strong with --on-accent number (unselected badge is outlined 1.5px --edge-strong with --ink number), aria-selected="true". Four cues, three of them independent of hue.
- Unselected stage tab: --surface fill, 1px --border edge (decorative), on hover 1.5px --edge-strong edge.
- Secondary button: --surface fill, 1.5px --edge-strong border (4.09:1 on surface, 3.83:1 on canvas), --ink label weight 600, no icon. Primary: --rose-tint fill, 1.5px --rose-edge border, --rose-ink label weight 600 and a trailing 16px north-east arrow SVG icon (aria-hidden). Primary and secondary therefore differ by fill, edge and icon presence.
- Links in body text: underlined at rest (1px, offset 3px), 2px on hover. Nav links: current section gets aria-current and a 2px --accent-strong bar under the label, which is a state cue, not decoration.
- Status: --success text plus words ("Human judgment at every critical decision"). The dot is decorative.
- Tints, --border, orchid, periwinkle and aqua never indicate state alone.

## 3. Typography

Family: Satoshi (Fontshare, already loaded by the live site, free for commercial use under the Fontshare license) with fallback -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif. Load weights 400, 500, 700 only (drop 300 and 900). JetBrains Mono 400 stays only for code and transcript blocks inside demos and case studies. One primary family on every page.
Reason: the approved image reads as a clean geometric humanist sans, Satoshi matches it, it is already licensed and cached, and switching to Source Sans 3 would change two things at once. Source Sans 3 remains the fallback if Satoshi fails QA (open decision D3).

| Role | Size (CSS) | px at 320 / 1440 | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Display (hero h1) | clamp(1.875rem, 1.35rem + 2.2vw, 3.25rem) | 30 / 52 | 500 | 1.08 | -0.02em |
| H2 section title | clamp(1.625rem, 1.3rem + 1.1vw, 2.25rem) | 26 / 36 | 700 | 1.15 | -0.01em |
| H3 feature card title (Resolve) | clamp(1.5rem, 1.3rem + 0.8vw, 2rem) | 24 / 32 | 700 | 1.15 | -0.01em |
| H3 card title | clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem) | 20 / 24 | 700 | 1.2 | 0 |
| Panel title (Resolution Engine, Working method) | clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem) | 20 / 26 | 700 | 1.2 | 0 |
| Body large (hero intro) | clamp(1.0625rem, 1rem + 0.3vw, 1.25rem) | 17 / 20 | 400 | 1.55 | 0 |
| Body | 1.0625rem | 17 | 400 | 1.6 | 0 |
| Long reading (case studies) | 1.125rem | 18 | 400 | 1.7 | 0 |
| Small (meta, captions, card descriptions) | 0.9375rem | 15 | 400 or 500 | 1.5 | 0 |
| Eyebrow label | 0.875rem | 14 | 700 | 1.3 | 0.08em uppercase, max 5 words |
| Button and tab label | 1rem | 16 | 600 (selected tab 700) | 1.2 | 0 |

Rules: nothing on screen under 14px. Line length 45 to 75 characters (hero intro max-width 34rem, body max-width 40rem). Heading order h1 once per page, then h2, h3. Text wraps naturally (text-wrap: balance on h1 and h2 only).

## 4. Spacing, radius, elevation, grid

```css
:root {
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-5: 20px; --space-6: 24px; --space-8: 32px; --space-10: 40px;
  --space-12: 48px; --space-16: 64px; --space-20: 80px; --space-24: 96px;
  --radius-card: 28px;   /* major cards and panels */
  --radius-inner: 14px;  /* nested rows, node tiles, frames */
  --radius-pill: 999px;  /* buttons, tabs, chips, nav capsule */
  --shadow-float: 0 6px 20px rgb(36 32 43 / 0.07);
  --shadow-float-hover: 0 10px 28px rgb(36 32 43 / 0.10);
  --content-max: 1280px;
}
```
Cards: 1px --border plus --shadow-float. No inner shadows, no glow. Floating panels (Resolution Engine, Working method, nav capsule) use the same shadow; none rotate.

| Width checked | Layout band | Side margin | Columns | Gutter | Section padding (top and bottom) | Card padding |
|---|---|---|---|---|---|---|
| 1440 | >= 1200 | auto, content max 1280 | 12 | 24 | 96 | 32 |
| 1024 | 900 to 1199 | 40 | 12 | 20 | 80 | 28 |
| 768 | 640 to 899 | 32 | 8 | 20 | 64 | 24 |
| 390 | 360 to 639 | 20 | 4 | 16 | 56 | 20 |
| 320 | below 360 | 16 | 4 | 12 | 48 | 16 |

CSS breakpoints: min-width 640px, 900px, 1200px (mobile first). Verify at exactly 1440, 1024, 768, 390 and 320. No horizontal scroll at any width, including at 400% zoom of 1280 (reflow at 320 CSS px).

---

# HOMEPAGE SPEC (Website Bot builds this first)

## 5. Homepage structure and real destinations

Order (desktop and mobile): Nav, Hero (intro, CTAs, proof strip, Resolution Engine, Working method), Selected work, Approach, Experience, What I'm learning, About, Connect, Footer.

Section ids. New ids are added; old ids stay on the same content so existing deep links keep working:

| Nav label | Target | Content | Old ids kept |
|---|---|---|---|
| Work | #work | Selected work bento plus the full project list | #work |
| Approach | #approach | "How I use AI" toolkit content and "How I can help" | #toolkit, #help on inner wrappers |
| Experience | #experience | Current "The journey" timeline | #journey on the same element |
| About | #about | Current principle and story section | #about |
| Connect (button) | #contact | Contact section | #contact |

Dropped: "Resources" (route /resources/ returns 404, no content exists). Learning and Skills sections stay on the page, reachable by scroll and footer links (#learning, #skills), not in the top nav. Resume link: footer and Connect section (resume.pdf), plus a "Resume" text link in the mobile menu.

## 6. Navigation: floating capsule

- Desktop (>= 900): sticky, top offset 16px, centered capsule max-width 1280 minus margins, height 64px, --surface fill, 1px --border, --shadow-float, --radius-pill, padding 8px 8px 8px 24px. Left: wordmark "janackeh" in --ink 700, 22px, followed by a period in --signature (decorative, the word is the link to #top, accessible name "Janackeh Blackwell, home"). Center: links Work, Approach, Experience, About, 16px 500 --ink, each target min 44px tall, 16px horizontal padding. Right: Connect primary tinted button (small size, 44px tall) with north-east arrow icon.
- 640 to 899: same capsule; links hidden behind a "Menu" button (text label plus 3-bar icon, 44x44 minimum, 1.5px --edge-strong border, pill). Connect button stays visible.
- Below 640: capsule spans full width minus side margins, height 56px, top offset 8px. Wordmark plus "Menu" button only; Connect moves into the menu.
- Menu panel: opens below the capsule as a card (--surface, --radius-card, --shadow-float), links stacked, 48px rows, Resume link last. Button has aria-expanded and aria-controls. Escape closes and returns focus to the Menu button. Selecting a link closes the menu. Focus is not trapped (it is a disclosure, not a modal); tabbing past the last link closes it.
- Scroll offset: scroll-margin-top 96px on every section so headings are not hidden under the capsule. The capsule never covers a focused element (check with keyboard at all widths).
- Current section: aria-current="true" on the matching link with a 2px --accent-strong underline bar (IntersectionObserver). Optional; if not built, no bar at all.
- The capsule is not translucent (no backdrop blur), so text under it never shows through.

## 7. Hero

Grid at >= 1200: intro in columns 1 to 5 (about 42%), graphics in columns 6 to 12 (about 58%). 900 to 1199: 5 / 7 split with smaller panels. Below 900: single column, order intro, CTAs, proof strip, Resolution Engine, Working method.

### 7.1 Intro copy (final unless marked)
- Eyebrow (--accent-strong, eyebrow style): "Curiosity-first support · Practical AI in CX" (shown uppercase; the middle dot is aria-hidden with a visually hidden comma). No line or rule under it. Source: Janackeh's LinkedIn banner, relayed by Chief Of Staff Nov 29, 2026. Replaces "CX Operations / Applied AI".
- H1, one element, two lines: "Ask better questions." then "Find the right fix." Source: the same banner. Replaces "Making complexity make sense." Display size and weight 500 unchanged. "better" sits in an inline box filled with --signature, text --ink (5.54:1), radius 6px, no wrap. Line 2 is a horizontal text gradient from --rose-edge to --focus (lowest point 4.83:1 on --canvas), with --rose-edge as the solid fallback where background-clip: text is unsupported and system colors in forced-colors mode. No animation.
- Deviation, rev 2.6: section 2 says "Gradients: allowed only inside a graphic where they explain something. None at launch." The line 2 text gradient is the one exception, taken because it is the signature of her banner. It uses existing tokens only and both ends pass AA. Removing the @supports block in style.css returns line 2 to solid --rose-edge. Not adopted from the banner: the dark background (section 2 and D2 keep the site light only), heavy display weight, and the "janackeh.me" line (the nav wordmark already carries it).
- Role line (small, 500, --ink-secondary): "Senior Customer Support Specialist at Zoro". Source: live site hero and Career Facts.
- Intro (body large, --ink-secondary): "I'm Janackeh Blackwell. I connect people, processes and intelligent systems to solve complex problems and create better customer experiences." Source: approved image. Positioning statement, not a factual claim.
- CTAs, 16px gap, wrap on narrow widths: Primary "Explore my work" to #work. Secondary "My approach" to #approach. Both 52px tall at desktop, 48px below 640, full width below 390 is not required but buttons must wrap rather than shrink text. At 320 they stack full width.

### 7.2 Proof strip (replaces "10+ years", "AI in practice", "Results-driven")
Three items in a row at >= 640, separated by 24px gaps and a 1px --border vertical divider that belongs to the layout (it separates items, so it is not a random line). Below 640: stack, no dividers. Each item: 32px icon tile (--rose-tint, --orchid-tint, --aqua-tint) with a --signature or hue glyph (decorative, aria-hidden), title 16px 700 --ink, caption 15px --ink-secondary.
1. Title "At Zoro since Aug 2023", caption "Support, escalations and complex cases". Source: Career Facts (Zoro, Aug 2023 to present; Escalations stretch assignment) and live site.
2. Title "94.1% QA average", caption "Across 17 QA evaluations at Zoro". Source: Career Facts, Confirmed.
3. Title "Human-in-the-loop AI", caption "Company-approved tools at work, reviewed by me". Source: live site ("At work I use only company-approved tools", "I review and edit every draft").
No other numbers. "10+ years" and "Results-driven" are removed.

### 7.3 Resolution Engine (primary interactive graphic)
Purpose: show how she works a complex case, with a synthetic example. It is a method walkthrough. It is not Resolve (the hackathon project) and not the Mispick Investigation demo, and it never uses those names as its own.

Frame: floating panel, --surface, --radius-card, 1px --border, --shadow-float, padding 28px (desktop) / 20px (below 640). Top row: three 10px window dots (--signature, --orchid, --aqua, aria-hidden, not clickable) and a badge "Interactive demonstration" (pill, --rose-tint fill, --rose-ink 14px 600 text, 1px --rose-edge).
- Title (panel title, h2 visually styled as panel title; the section heading level is h2 because it starts a region): "The Resolution Engine".
- Subtitle (small, --ink-secondary): "An illustrative walkthrough of how I work a complex case into an informed decision." (Changed from "A real-world look..." because the example is synthetic.)
- Stage tabs, a real tablist: role="tablist" aria-label="Resolution stages"; four role="tab" buttons with aria-controls to one role="tabpanel". Arrow Left and Right move and select (automatic activation), Home and End jump, Tab moves into the panel. Labels:
  1 "Investigate", 2 "Connect", 3 "Decide", 4 "Improve". (Stage 3 renamed from "Resolve" to "Decide" so the engine never reads as the Resolve project.)
  Tab anatomy: pill, min height 44px, padding 8px 16px 8px 8px, step badge 24px circle plus label 16px. States in section 9.
  Layout: one row of four at >= 1200 inside the panel; 2 x 2 grid from 360 to 1199; below 360 a single column. Labels stay 16px and never break inside a word (overflow-wrap: normal; no shrinking, no horizontal scroll).
- Panel content per stage: 40px icon tile (tint plus glyph, aria-hidden), heading 18px 700, one or two sentences body 16px --ink-secondary.
  1 Investigate. Heading "Establish the facts". Body "Review the evidence, find the gaps and clarify what happened."
  2 Connect. Heading "Compare and connect". Body "Compare what was ordered with what arrived, spec by spec, and keep verified facts separate from assumptions."
  3 Decide. Heading "Recommend, then a person decides". Body "Classify the likely cause, such as a true mispick, packaging change, vendor substitution, listing error or variation confusion, and propose a next step. A person checks eligibility and approves."
  4 Improve. Heading "Prevent the repeat". Body "Record the outcome and flag the listing, catalog or process fix so the next case is easier."
  Source: live site Mispick Verification card and How I can help copy (six classifications, spec comparison, "the work that prevents repeats").
- Scenario disclosure row under the content: --surface-sunken, --radius-inner, 1px --edge-strong, 48px min height, a native <details>/<summary> or button with aria-expanded. Summary: "Example: a customer received the wrong product (illustrative)". Expanded body per stage, labeled "Illustrative example, not a real customer or employer case":
  1 "The order says one size; the photo shows another. Missing: the packing slip."
  2 "The listing specs, the photo and the received label are compared line by line."
  3 "Likely cause: variation confusion. Suggested next step: replacement. Status: waiting for human approval."
  4 "Outcome logged. Suggested fix: clearer size labels on the listing."
  These lines are synthetic and must stay labeled as illustrative.
- Footer row: status "Human judgment at every critical decision" (--success text 15px 600 with an 8px --success dot, aria-hidden), and at the right a text link "Try the full mispick demo" to /investigation/ (link style, underlined) and a "Start over" tertiary button that returns to stage 1 and moves focus to tab 1. "Start over" is disabled (aria-disabled, --ink-disabled label) while stage 1 is already selected with the example closed.
- Announcements: the tabpanel is labelled by the selected tab; no extra live region needed with the tab pattern. If Website Bot uses buttons instead of tabs, add aria-pressed and a polite live region announcing "Stage 2 of 4, Connect".
- No auto advance, no timers.
- No-JS fallback: all four stages render as an ordered list of headed blocks inside the panel (progressive enhancement adds the tablist and hides the inactive panels with the hidden attribute).
- Motion: panel content crossfade 150ms opacity plus 8px translateY 200ms ease-out on stage change; tab state change 100ms. Reduced motion: no translate, opacity crossfade 100ms only. Disclosure opens with no height animation under reduced motion.
- No external calls, no data collection.

### 7.4 Working method (subordinate graphic, replaces the private ecosystem diagram)
The private "Knowledge (Second Brain) / Coordination (Chief of Staff) / Execution (Specialist agents)" diagram is removed entirely. No internal tool, workspace or agent names, and no depiction of her personal agent setup.

- Frame: floating panel below the Resolution Engine, offset 48px to the right at >= 1200 (it never overlaps the engine; 24px vertical gap), full width of the graphic column at 900 to 1199, full width below 900. --surface, --radius-card, 1px --border, padding 24px.
- Title (panel title): "How I put AI to work", with a 32px decorative icon tile.
- Three nodes in a row at >= 640, connected by 24px chevron SVG connectors in --ink-secondary (meaning: sequence; aria-hidden because the list order carries it). Below 640 nodes stack vertically with a downward chevron between them.
  Node 1, --rose-tint fill: "Discover", caption "Ask what it's for, what size and how it's used".
  Node 2, --orchid-tint fill: "Draft and verify", caption "Approved AI drafts; I check sources and item numbers".
  Node 3, --aqua-tint fill: "Approve and reuse", caption "A person approves; the fix becomes a playbook".
  Node title 16px 700 --ink, caption 15px --ink-secondary, node radius --radius-inner, padding 16px, each with a 20px glyph (decorative).
  Source: live site (discovery questions, Search Gap method, "verify item number", human review, "Turn one fix into a reusable playbook").
- Footer row (--surface-sunken, --radius-inner, 15px --ink-secondary, centered): "Company-approved tools at work | Human review | Continuous improvement". Use a middle dot or a thin vertical separator element, not a dash.
- Markup: an ordered list (ol) of three items with the visual nodes as list items; accessible name from the title. Static, not interactive. Nothing is clickable, so no node looks like a button (no hover lift, default cursor).
- Motion: none. Optional one-time 300ms fade-in on first view, skipped entirely under reduced motion.

## 8. Selected work (asymmetric bento)

Header row: H2 "Selected work" left; right text link "All projects and case studies" to #all-projects (the existing full project list, kept below the bento with id="all-projects"). Link underlined (the mockup's underline is a link affordance, not decoration).

Grid at >= 1200: Resolve feature card columns 1 to 7 spanning two rows; Signal card columns 8 to 12 row 1; Practical AI workflows card columns 8 to 12 row 2. 24px gaps. 900 to 1199: same with 7 / 5. 640 to 899: Resolve full width, then the other two side by side. Below 640: single column in the order Resolve, Signal, Practical AI workflows.

Card anatomy (content above graphic): eyebrow, title, one or two lines of description, action, then the visual. All card visuals are real or labeled.

1. Resolve (feature). Eyebrow "Featured project". Title "Resolve". Description "A working end to end demo I built outside of work for the PayPal AI Hackathon. A PayPal sandbox refund runs only after a person approves." (live site). Actions: primary tinted "Explore Resolve" to https://devpost.com/software/resolve-vhe4mz and a text link "GitHub" to https://github.com/janackeh/resolve. Visual: assets/resolve-thumb.jpg in a framed card (--radius-inner, 1px --border) with caption "Illustration" (approved by Chief Of Staff, Nov 28, 2026). The image shows an invoice payment, not the complaint and refund flow, so it is treated as an illustration. Replacing it with a real capture of the Resolve demo later is allowed; then the caption becomes "Screenshot of the Resolve demo". The mockup's "Case review workspace" UI is not built as a fake screenshot.
2. Signal. Eyebrow "Portfolio prototype". Title "Signal". Description "A portfolio prototype built for an ApartmentIQ AI Operations Lead application exercise. Not employer work." Actions: "Try the demo" to https://signal-apartmentiq.pplx.app and "GitHub" to https://github.com/janackeh/signal-apartmentiq-demo. Visual: a real screenshot of the Signal demo captured by Website Bot, caption "Screenshot of the Signal prototype". If no capture, no visual (text card). The mockup's bar chart is not built (it would be a meaningless chart).
3. Practical AI workflows (renamed from "AI Experimentation"). Eyebrow "Demos and case studies". Title "Practical AI workflows". Description "Call-note drafting and mispick verification. Demos you can try, with a person reviewing every output." Actions: "Call-note demo" /demo/, "Mispick demo" /investigation/ (text links). Visual: 40px icon tile only.
Each card: whole-card click is not used; only the named links and buttons are interactive (no nested interactive elements, no decorative browser chrome that looks clickable). Card arrow buttons in the mockup (the round north-east icons) are real links with accessible names ("Open Signal demo") or are omitted.

## 9. Control states (homepage and every page)

| Control | Default | Hover | Focus-visible | Active / selected | Disabled |
|---|---|---|---|---|---|
| Primary tinted button | --rose-tint fill, 1.5px --rose-edge, --rose-ink 600, NE arrow icon | --rose-tint-hover fill, --shadow-float-hover, icon shifts 2px up-right (no shift under reduced motion) | 2px --focus outline, 2px offset, outside the border | Pressed: --rose-tint-active fill, no shadow | --surface-sunken fill, 1.5px --border, --ink-disabled label, no icon movement, aria-disabled, cursor not-allowed |
| Secondary button | --surface fill, 1.5px --edge-strong, --ink 600 | --surface-sunken fill, border stays | same ring | Pressed: --rose-tint fill, border --edge-strong | --surface-sunken, 1.5px --border, --ink-disabled |
| Tertiary button ("Start over") | no fill, --ink 600, underline on hover only | underline 2px | same ring | --surface-sunken fill | --ink-disabled, no underline |
| Text link | --link, 1px underline offset 3px | underline 2px | same ring | visited: same color | n/a |
| Nav link | --ink 500 | --surface-sunken pill background | same ring | current: aria-current plus 2px --accent-strong bar under label | n/a |
| Menu button | --surface, 1.5px --edge-strong, label "Menu" | --surface-sunken | same ring | open: label "Close", icon becomes an X, aria-expanded true | n/a |
| Stage tab | --surface fill, 1px --border, outlined badge (1.5px --edge-strong), label 500 | 1.5px --edge-strong border | same ring (outline sits outside the 2px selected border) | selected: --rose-tint fill, 2px --accent-strong border, filled --accent-strong badge with --on-accent number, label 700, aria-selected true; pressed: --rose-tint-active | n/a (all stages always available) |
| Scenario disclosure | --surface-sunken, 1px --edge-strong, chevron down | --surface fill | same ring | open: chevron rotates 180 degrees (instant under reduced motion), aria-expanded true | n/a |
| Filter chip (project list, if built) | --surface, 1.5px --edge-strong, --ink 500 | --surface-sunken | same ring | selected: --rose-tint fill, 2px --accent-strong border, 700 label, check icon, aria-pressed true | --ink-disabled when a filter has zero items, still focusable with aria-disabled and a count "0" |

Focus ring everywhere: outline 2px solid var(--focus); outline-offset 2px; never removed; never clipped by overflow hidden (use padding on scroll containers). Targets: 44 x 44 CSS px minimum for every button, tab, chip and menu link; inline text links are exempt.

## 10. Homepage motion

Durations: hover 100ms, state confirmation 150ms, entering UI (menu, disclosure) 200 to 250ms, ease-out cubic-bezier(0.16, 1, 0.3, 1). No parallax, no looping motion, no auto-advancing content. The current site's .reveal scroll animation may stay as an opacity fade of 300ms with max 12px translate, once per element. Under prefers-reduced-motion: reduce, remove every translate, scale and rotate; keep opacity changes at 100ms or remove them; content is visible without JS.

## 11. Homepage responsive summary

| Width | Nav | Hero | Graphics | Selected work |
|---|---|---|---|---|
| 1440 | Capsule with 4 links and Connect | 5 / 7 columns, H1 52px | Engine top; Working method offset 48px right below it, no overlap | Bento: Resolve 7 cols x 2 rows, Signal and Workflows stacked in 5 cols |
| 1024 | Capsule with links and Connect (tighter padding 12px per link) | 5 / 7, H1 about 44px | Engine full graphic column, tabs 2 x 2 (one row of four does not fit at 16px); Working method below, no offset | Bento 7 / 5 |
| 768 | Capsule, Menu button, Connect | Single column, H1 about 38px, CTAs in one row | Engine full width, tabs 2 x 2 then one row if it fits at 16px; method nodes in a row | Resolve full width, two cards side by side |
| 390 | Capsule, wordmark and Menu | Single column, H1 30px, CTAs wrap | Engine tabs 2 x 2, method nodes stacked | One column |
| 320 | Same as 390, 16px margins | CTAs stacked full width | Engine padding 16px, tabs in one column at 16px label size, no horizontal scroll | One column |

Mobile reading order: nav, eyebrow, H1, role line, intro, CTAs, proof strip, Resolution Engine, Working method, Selected work.

---

# FULL-SITE SPEC (extends the homepage language)

## 12. Extending the language to every page

Real page list (repo at 47dde21 and live routes, all HTTP 200 on Nov 28, 2026): / (index.html), /demo/ (Call-Note Drafting demo), /case-study/ (Call-Note Drafting case study), /case-study/mispick-verification/ (Mispick Verification case study), /investigation/ (Mispick Investigation demo), /resume.pdf (file, not restyled), banner.html (LinkedIn banner source, internal, not linked; restyle only after D6). /resources/ does not exist and is not created.

### 12.1 Shared foundation (all pages)
- One shared stylesheet /tokens.css holding sections 2 and 4 plus the semantic tokens below, linked first on every page. Page stylesheets (style.css, demo/demo.css, case-study/case-study.css, investigation/investigation.css) map their existing variable names to these tokens (for example --color-primary to --accent-strong for text uses, --color-primary-soft to --rose-tint) instead of keeping their own hex values. Remove the [data-theme="dark"] blocks and the theme toggle buttons on all pages together (D2).
- Same floating capsule nav on every page. Subpages: wordmark links to /, links are "Work" (/#work), "Approach" (/#approach), "Experience" (/#experience), "About" (/#about) and Connect (/#contact). Pages that today have a local nav (demo-nav, inv-nav, header-nav) keep their in-page links as a second row "On this page" of pill links (tertiary style) below the capsule, wrapping, not scrolling sideways.
- Same footer on every page: wordmark, line "Customer operations and practical AI. Los Angeles, CA" (interim fallback, pending her confirmation, see 13.4 C5), links Work, Approach, Experience, LinkedIn, GitHub, Resume.
- Skip link "Skip to content" first in tab order on every page (exists today; restyle as a primary tinted button when focused, top-left, 16px offset).
- Page background --canvas, content in --surface cards with --radius-card. No page gets a background gradient or decorative shapes.

### 12.2 Semantic status tokens (used by demos and case studies only)

```css
:root {
  --success-tint: #E3F4EA;
  --warning-ink: #7A4F00;
  --warning-tint: #FFF4DC;
  --danger-ink: #9A2424;
  --danger-tint: #FDECEC;
  --code-bg: #1C1C1E;
  --code-ink: #F5F5F7;
}
```
pair: --success on --success-tint min 4.5 match or added text in demos
pair: --warning-ink on --warning-tint min 4.5 needs-check text in demos
pair: --warning-ink on --surface min 4.5 warning text on cards
pair: --danger-ink on --danger-tint min 4.5 mismatch or removed text in demos
pair: --danger-ink on --surface min 4.5 error text on cards
pair: --code-ink on --code-bg min 4.5 code and transcript blocks
pair: --ink on --success-tint min 4.5 body text inside success callout
pair: --ink on --warning-tint min 4.5 body text inside warning callout
pair: --ink on --danger-tint min 4.5 body text inside danger callout
pair: --focus on --success-tint min 3 focus ring inside success callout
pair: --focus on --warning-tint min 3 focus ring inside warning callout

Every status also carries a word and an icon (check, alert, cross). Example: "Match", "Needs check", "Mismatch". Color is never the only cue. The current investigation values (--color-good #2f8f5e, --color-warn #b8860b, --color-bad #c0504d) are replaced because they are not measured for text use.

### 12.3 Demo pages: /demo/ and /investigation/
- Header block: eyebrow "Interactive demo" (--accent-strong), H1 at H2 scale (clamp 1.625rem to 2.25rem, these are tools, not posters), one-line purpose, and a labeled notice card "Synthetic data. No customer or employer records. Nothing is sent anywhere." [VERIFY that both demos use only synthetic data; current pages say they are demos, Website Bot confirms in code].
- Work areas are --surface cards with --radius-card, 24px padding, separated by 24px. Inputs: --surface fill, 1.5px --edge-strong border, 14px radius, 48px min height, label above (16px 600), help text 15px --ink-secondary, error text --danger-ink with icon and aria-describedby.
- Buttons map to section 9: btn-primary and btn-solid become the primary tinted button; btn-ghost becomes the secondary button; copy-btn and reset-btn become tertiary buttons with text labels ("Copy note", "Reset"), and a polite live region announces "Copied".
- /investigation/ scenario chips (scenario-chips) use the filter chip spec (selected: 2px --accent-strong, 700, check icon, aria-pressed). View toggle (vt-btn is-active) uses the stage tab selected spec. Compare table: header row --surface-sunken, 1px --border row rules (these separate data, so they are meaningful), status cells use 12.2 tokens plus words.
- /demo/ before and after note diff: added text --success on --success-tint with a "+" prefix label read as "added"; removed text --danger-ink on --danger-tint with strikethrough plus "removed" in visually hidden text.
- Window dots (--signature, --orchid, --aqua) may top the main demo frame, matching the homepage, decorative only.
- Loading, empty, error states (from state-coverage craft): Loading: these demos run locally, so no spinner is expected; if any step takes over 300ms, show "Working" text with a static icon. Empty: before input, show the example prompt and a "Load example" tertiary button. Error: inline message under the field with what to do next. Populated: as today. Edge: long pasted text wraps inside the card with max-height 60vh and internal scroll that keeps the focus ring visible.
- /demo/ mode pills (segmented control): two across at 400 and up; below 400 they stack full width, one per row, so labels never wrap inside a pill.
- Motion: none beyond 150ms state changes. Reduced motion removes all translate.

### 12.4 Case-study pages: /case-study/ and /case-study/mispick-verification/
- Editorial reading layout: single column, max-width 44rem for text (long reading size 18px, line height 1.7), wide figures up to 960px. Sticky table of contents at >= 1200 in a left rail (aria-label "On this page", current item with aria-current and 2px --accent-strong bar); below 1200 the contents collapse into a disclosure at the top. Every contents link is at least 44px tall in both layouts. The current item never relies on tint alone: in the rail it gets the 2px bar and weight 700; in the disclosure it gets weight 700 plus a 2px --accent-strong underline (the tint is optional on top).
- Header: eyebrow "Case study", H1 at H2 scale plus one size up (clamp(1.875rem, 1.4rem + 1.6vw, 2.75rem)), a summary card (TL;DR section) on --surface with labeled rows Problem, Role, Tools, Status.
- Sections (block reveal) become --surface cards only for TL;DR, Before / after and Try the demo; other sections sit directly on --canvas to avoid a wall of cards. Section headings h2 with 48px top spacing.
- Before / after: two columns at >= 900 labeled "Before" and "After" in text, stacked below 900. Not color coded.
- "Metrics to track" stays labeled as metrics she would track, not results (no invented numbers; current page wording kept).
- Code and prompt blocks: --code-bg and --code-ink, JetBrains Mono 15px, horizontal scroll inside the block only, with a visible focusable region (tabindex 0, aria-label "Prompt example").
- Try the demo CTA card: primary tinted button to the matching demo, secondary to GitHub where a repo exists.

### 12.5 Homepage lower sections
- Approach (#approach): H2 "How I use AI" (reuse live "Tools I run. Checks I insist on." as the H2 if she prefers the live wording; default is the live wording). Toolkit cards in an asymmetric 7 / 5 bento at >= 1200. "How I can help" items as a 3-column grid of text cards at >= 1200, 2 at 768, 1 below 640. Each card: 40px icon tile, h3 card title, body 16px.
- Experience (#experience): vertical timeline, date column 160px at >= 900 (15px 600 --ink-secondary), content column with role and company as h3, description 16px. Below 900 the date sits above the role. The timeline rule is a 2px --border line connecting entries (it shows sequence, so it is meaningful). Each entry dot is --surface with 2px --edge-strong border; the current role dot is filled --accent-strong plus the word "Current".
- What I'm learning (#learning): status pills "In progress", "Next", "Exploring", "Optional" as text pills (--surface-sunken, 15px 600 --ink). Status is the word, not a color.
- Skills (#skills): chips as static tags (--surface-sunken, 15px, not buttons, no hover). Four groups in a 2 x 2 grid at >= 900.
- About (#about): principle quote as a large statement (H2 scale, 500 weight) in a --surface card, story text at long reading size.
- Connect (#contact): --surface card, H2, three contact rows (Email, LinkedIn, GitHub) as 56px tall rows with icon, label and value; plus primary "Download resume" to /resume.pdf and secondary "Connect on LinkedIn".
- Full project list (#all-projects): cards in a 2-column grid at >= 900 (content above graphic), 1 column below. Concept cards keep the "Concept" eyebrow and must look different from built projects: no demo button, dashed 1.5px --edge-strong border plus the word "Concept". Optional filter chips: All, Built, Prototype, Concept (spec in section 9). If built, filtering is real, the result count is announced politely and focus stays on the chip.

### 12.6 Any new page
Start from: capsule nav, page header (eyebrow, H1, one-sentence purpose), --surface cards on --canvas, one primary action, the shared footer. One graphic at most per view unless it is a demo. Run section 2.1 pairs and section 9 states. No new color tokens without adding a measured pair line here.

## 13. Content rules and verification

### 13.1 Verified facts available to the build
From Career Facts and Evidence (Confirmed or Documented) and the live site:
- Zoro (Grainger e-commerce marketplace), remote, Aug 2023 to present; Customer Support Representative Aug 2023 to Oct 2025; Senior Customer Support Specialist (current); Escalations Specialist stretch assignment Nov 2025 to Mar 2026.
- 94.1% average across 17 QA evaluations (Confirmed). 60+ B2B and B2C cases per day with 95%+ CSAT (Documented). About 20% fewer escalations (Documented). Keller Mortgage: file-to-close cut by five business days and underwriting revisions cut about 66% (Confirmed).
- Mortgage and financial services: 5 years total (Confirmed). Safe phrasing: "five years of mortgage processing" or "nearly 5 years".
- 45-minute product-search training using Gemini-assisted research methods, Sept 2026 (Documented).
- Signal: prototype built for an ApartmentIQ AI Operations Lead application exercise. Not employer work, not deployed.
- Resolve: working end to end demo built outside of work for the PayPal AI Hackathon; PayPal sandbox refund only after a person approves; extraction and proposal logic mocked (live site).
- AI time savings were never measured. Never claim them.

### 13.2 Interim content fallbacks (set by Chief Of Staff, Nov 28, 2026, until Janackeh answers on Sun Nov 29, 3 PM PT)
Rules: (a) Zoro and Sauce Labs use the Career Facts wording, and show years only (no months) wherever the live site and Career Facts disagree. (b) Where titles conflict, use the title on her resume (/workspace/job-packets/subject-escalations-lead/Jan_Blackwell_Subject_Customer_Support_Escalations_Lead_Resume.pdf, read with pdftotext Nov 28, 2026). (c) Location is "Los Angeles, CA" only, with no work-mode claim. (d) SunTrust Mortgage stays off the site because it is not on the live site (checked: 0 matches in evidence/live-index.html and in index.html at 47dde21). Lines governed by (a) to (c) are marked "pending her confirmation" in 13.4 and are patched after Sunday.

Remaining [VERIFY] items (not covered by the interim rules):
1. [VERIFY] Keller Mortgage dates: live "2020 to 2022", Career Facts and resume "Aug 2020 to May 2022". Compatible; keep the live years "2020 to 2022" (no change to the live line other than dash removal).
2. [VERIFY] Early roles (Property Manager, Greenleaf Management, 2014 to 2016, occupancy 78% to 96% and 80% to 99%; 911 dispatch; insurance claims) are on the live site but intentionally excluded from Career Facts. Not contradicted; they stay as on the live site. Do not add new numbers.
3. [VERIFY] Black Tech Denver founder role (live site, "Sep 2022 to Present") is not in Career Facts. Not contradicted; stays as on the live site.
4. [VERIFY] Hero intro sentence and "Making complexity make sense." come from the approved image (positioning copy she approved visually). No factual claim; ship as is unless she edits.
5. [VERIFY] Team adoption of the Gemini call-note workflow, Gems and prompt library is unconfirmed (Career Facts and resume). Copy must say "my workflow" or "I built and use", never "adopted by my team".

### 13.3 Copy rules
- No em dashes, en dashes or arrow characters anywhere in site copy, including the existing pages Website Bot touches (titles like "Janackeh Blackwell, Call-Note Drafting Demo" use a comma or a vertical bar). Replace "Try the demo" plus arrow with "Try the demo" and an SVG icon.
- No "10+ years", no "Results-driven", no "real-world" for synthetic examples.
- Resolution Engine (homepage method walkthrough), Resolve (hackathon project) and Mispick Investigation (demo) keep separate names everywhere.
- No private tool, workspace or agent names (Second Brain, Chief of Staff, agent names, Notion page names). "AI agents outside of work" stays as the live site phrases it, without listing them.
- Plain first person, short sentences, per janackeh-writing-rules.

### 13.4 Content log (exact strings to ship)

| ID | Location on site | Final string | Source | Status |
|---|---|---|---|---|
| C1 | Experience timeline, current Zoro role | "Senior Customer Support Specialist, Zoro" with dates "2026 to present" | Title: Career Facts and resume. Live shows "Mar 2026 to Present"; Career Facts gives a first senior stint from Oct 2025 and no start month for the current stint, so the sources disagree and years only are shown | Pending her confirmation |
| C2 | Experience timeline, escalations role | "Escalation Specialist (stretch assignment), Zoro" with dates "Nov 2025 to Mar 2026" | Title: matches the shipped /resume.pdf, per Chief Of Staff's rule to match the shipped resume exactly (Nov 29, 2026). Career Facts and the job-packet resume say "Escalations Specialist"; Chief Of Staff will reconcile both resumes. Dates agree in all three sources, so months stay | Pending her confirmation (title) |
| C3 | Experience timeline, first Zoro role | "Customer Support Representative, Zoro" with dates "Aug 2023 to Oct 2025" | Live, Career Facts and resume agree | Verified |
| C4 | Experience timeline, Sauce Labs | "Open Source / SaaS UX Research Fellow, Sauce Labs" with dates "2022 to 2023" | Title: Career Facts and resume (live says "Open Source Fellow"). Dates: live "2022 to 2023" vs Career Facts "Dec 2022 to May 2023", so years only | Pending her confirmation |
| C5 | Hero meta, Connect section, footer, any location mention | "Los Angeles, CA" (no "Remote only", no "remote and hybrid", no on-site claim) | Career Facts and resume header; interim rule (c) | Pending her confirmation |
| C6 | Connect section heading (live: "Seeking remote Customer Operations...", branch: "Seeking remote and hybrid...") | "Seeking Customer Operations, Customer Success, Product/Technical Support, and AI-enabled support roles at technology and AI companies." | Live wording with the work-mode word removed per rule (c) | Pending her confirmation |
| C7 | Hero role line | "Senior Customer Support Specialist at Zoro" | Live, Career Facts, resume | Verified |
| C8 | Proof strip item 1 | "At Zoro since Aug 2023" / "Support, escalations and complex cases" | All three sources agree on Aug 2023 | Verified |
| C9 | Proof strip item 2 | "94.1% QA average" / "Across 17 QA evaluations at Zoro" | Career Facts (Confirmed) and resume | Verified |
| C10 | Experience timeline | SunTrust Mortgage not shown | Not on the live site; interim rule (d) | Pending her confirmation |
| C11 | Resolve card visual caption | "Illustration" | Approved by Chief Of Staff, Nov 28, 2026 | Approved |

## 14. Change log against package DESIGN.md rev 1.0

| Area | Package draft | This spec | Why |
|---|---|---|---|
| Tokens | 14 tokens, candidates | 25 color tokens plus 7 semantic; added --surface-sunken, --ink-disabled, --on-accent, --rose-tint-hover, --rose-tint-active, --rose-edge, --accent-strong, --edge-strong, three hue tints | States and non-color cues needed measurable values |
| Pair lines | none (token_check found 0) | 54 machine-checkable pair lines, all pass | Make contrast verifiable |
| Selected stage tab | tint fill only | 2px --accent-strong edge, 700 weight, filled badge, aria-selected | Known issue: needs 3:1 non-color cue |
| Secondary button | white pill, faint border | 1.5px --edge-strong (4.09:1 on surface) | Known issue: boundary was 1.32:1 |
| Primary button | tint fill (1.12:1 vs canvas) | tint plus 1.5px --rose-edge (4.83:1) plus icon | Boundary and primary vs secondary cue |
| Pink #FF58B2 | decorative, "test" | decorative only, listed uses | Measured 2.70 and 2.88, fails as text and indicator |
| Orchid, periwinkle, aqua, border | could read as markers | decorative only, never state | Measured 1.67 to 2.77 |
| Typography | Source Sans 3 trial | Satoshi 400/500/700 kept, Source Sans 3 fallback; full scale table | Licensed and loaded, matches image, fewer changes |
| Breakpoints | 640, 900, 1200 proposed | same plus explicit 1440, 1024, 768, 390, 320 behavior | Mockup is desktop only |
| Nav | Work, Experience, Approach, About, Resources, Connect | Work, Approach, Experience, About, Connect; Resources dropped; old anchors kept | /resources/ is 404 |
| Hero headline (rev 2.6) | "Making complexity make sense.", eyebrow "CX Operations / Applied AI" | "Ask better questions. Find the right fix.", eyebrow "Curiosity-first support · Practical AI in CX", --signature box on "better", text gradient on line 2 | Match her new LinkedIn banner; light canvas kept |
| Hero proof | "10+ years", "AI in practice", "Results-driven" | "At Zoro since Aug 2023", "94.1% QA average", "Human-in-the-loop AI" | Unsupported claims removed, verified facts used |
| Hero role | not shown | "Senior Customer Support Specialist at Zoro" line | Live site carries it |
| Engine subtitle | "A real-world look..." | "An illustrative walkthrough..." | Example is synthetic |
| Engine stage 3 | "Resolve" | "Decide" | Keep Resolution Engine distinct from Resolve |
| Engine content | generic | stages tied to the live mispick method; link to /investigation/ | Real methodology, real destination |
| Ecosystem graphic | Second Brain, Chief of Staff, specialist agents | "How I put AI to work": Discover, Draft and verify, Approve and reuse | Privacy; no internal names |
| Signal card | "surfaces insights and drives improvement" plus bar chart | portfolio prototype for ApartmentIQ application exercise; real screenshot or none | Accuracy; no meaningless chart |
| "AI Experimentation" card | Learning Lab | "Practical AI workflows" linking to the two demos | Name collided with a private lab page |
| Resolve visual | fake "Case review workspace" | resolve-thumb.jpg labeled "Illustration" or a real capture | No fake screenshots |
| Dark theme | not addressed | retired at launch (D2) | Passport selects light; halves QA surface |
| Other pages | "do not redesign without scope approval" | full extension rules (section 12) | Build scope now includes the whole site |
| Status colors in demos | page-local, unmeasured | shared semantic tokens with pairs | Consistency and contrast |
| Rev 2.5 content C2 (Nov 29, 2026, about 12:05 AM PT) | C2 title "Escalations Specialist (stretch assignment), Zoro" | C2 title "Escalation Specialist (stretch assignment), Zoro", matching the shipped /resume.pdf and master 2ea2c44, per Chief Of Staff. Still pending her confirmation. Sections changed: header, 13.4, 14 | Chief Of Staff rule: match the shipped resume exactly |
| Rev 2.4 polish PR #3 QA (Nov 29, 2026, about 12:05 AM PT) | 12.4 rail and disclosure had no target height or current-item cue below 1200; 12.3 had no mode pill breakpoint (round 2 F9 said below 360) | 12.4: contents links 44px tall in both layouts; current item below 1200 is weight 700 plus a 2px --accent-strong underline, never tint alone. 12.3: mode pills stack full width below 400. Applies the existing rules in 2.2 and the 44px target standard. Sections changed: header, 12.3, 12.4, 14 | Polish PR #3 QA found 40px rail links, a tint-only current link and 3-line pills at 360 |
| Rev 2.3 round 2 QA (Nov 28, 2026, about 11:40 PM PT) | Stage tab padding 8px 16px 8px 8px; 1.5px control edges | Accepted as built: tab padding 6px 11px 6px 6px (selected 5px 10px 5px 5px) and badge gap 2px smaller, so "Investigate" fits on one line at 1200 and 360. 1.5px edges may paint as 1px at DPR 1; colors still measure 3.83:1 and 4.09:1, so the width stays 1.5px (no 2px requirement). Sections changed: header, 14 | Measured in round 2 QA |
| Rev 2.2 design QA (Nov 28, 2026, about 11:20 PM PT) | Stage 1 body "clarify what actually happened"; tabs one row from 900 and 2 x 2 at 320 | Stage 1 body "clarify what happened" (Website Bot dropped "actually" per her writing rules, accepted). Tabs one row only at >= 1200, 2 x 2 from 360 to 1199, one column below 360, no mid-word breaks. Sections changed: header, 7.3, 11, 14 | QA found "Investi gate" style breaks at 1024 and 320; writing rule #3 |
| Passport | V1.8 | unchanged; superseded gradient selections marked in section 1 | Preserve calibration history |
| Rev 2.1 interim content (Nov 28, 2026, about 10:30 PM PT) | 13.2 listed date, title and location conflicts as [VERIFY] with my own fallbacks | Chief Of Staff interim rules applied: Career Facts wording, years only where sources disagree, resume title where titles conflict, "Los Angeles, CA" only, SunTrust left out. New content log 13.4 with C1 to C11; C1, C2, C4, C5, C6, C10 pending her confirmation (Sun Nov 29, 3 PM PT). D2, D3, D4 and the resolve-thumb "Illustration" caption approved by Chief Of Staff Nov 28. Sections changed: header, 8, 12.1, 13.2, 13.4 (new), 14, 15, 16 | Unblock the build until she answers |

## 15. Asset inventory

| Asset | Status | Owner | Rule |
|---|---|---|---|
| Wordmark "janackeh." | Type only (Satoshi 700 plus --signature period) | Website Bot builds | No image logo |
| Favicon set (favicon.svg, 32, apple-touch) | Exists, rose based | Website Bot | Keep at launch; pink update optional later (D6) |
| Resolve visual | assets/resolve-thumb.jpg exists | Website Bot captures if replaced | Caption "Illustration" (approved by Chief Of Staff, Nov 28, 2026) |
| Signal visual | none in repo | Website Bot captures from https://signal-apartmentiq.pplx.app | Real screenshot only, labeled, no private data |
| Demo captures for case-study figures | existing pages | Website Bot | Real captures of the public demos |
| Icons | none specified in repo | Website Bot | One open-license outline set (for example Lucide, ISC license), 1.75px stroke, decorative icons aria-hidden |
| Resolution Engine and Working method | built in HTML, CSS and inline SVG | Website Bot | No raster images, so text stays real text |
| Open Graph image | not specified | Design Style can supply after build | 1200 x 630, canvas background, wordmark, H1 |

## 16. Open decisions and approvals for Janackeh (through Chief Of Staff)

- D1 [interim fallback applied, pending her confirmation Sun Nov 29, 3 PM PT] Zoro titles and dates, Sauce Labs title and dates, location and work mode. Shipping strings are C1, C2, C4, C5 and C6 in 13.4.
- D2 [approved by Chief Of Staff, Nov 28, 2026] Dark theme retired at launch. Reversing it later needs a full dark token set and pair lines.
- D3 [approved by Chief Of Staff, Nov 28, 2026] Satoshi kept over Source Sans 3.
- D4 [approved by Chief Of Staff, Nov 28, 2026] Nav drops "Resources" and uses Work, Approach, Experience, About, Connect.
- D5 [interim fallback applied, pending her confirmation] SunTrust Mortgage left off the timeline because it is not on the live site (C10).
- D6 [later] Pink update for favicon, LinkedIn banner and README so the brand matches the site.
- D7 [approved by Chief Of Staff, Nov 28, 2026] resolve-thumb.jpg ships with the caption "Illustration" (C11).
- No approval is needed for the token or state fixes; they follow her confirmed direction.

## 17. Handoff to Website Bot

- Tool: plain HTML, CSS, JS in /workspace/website/janackeh-me on branch redesign/2026-11 (Website Bot owns git).
- Files to touch: new /tokens.css; style.css, base.css, app.js, index.html; demo/demo.css and index.html; case-study/case-study.css, case-study/index.html, case-study/mispick-verification/index.html; investigation/investigation.css and index.html.
- Must not change: demo logic and outputs, case-study facts and metrics wording (other than dash removal and the [VERIFY] fallbacks), resume.pdf, external URLs, existing anchor ids (kept as aliases), LICENSE.
- First artifact should prove: the homepage at 1440 and 390 matches the approved image's composition with the fixed tokens, the stage tabs work by keyboard, and nothing overflows at 320.
- QA: Design Style runs design-check (token_check.py plus render_check.py at 1440, 1024, 768, 390, 320) on the preview and writes stage2-spec/DESIGN-QA-RESULT.md. A failure blocks release.
