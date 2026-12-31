---
name: qingke-editorial
description: "Turns technical articles, research papers, talks, and long-form notes into Qingke-style editable publications: 3:4 article carousels, portrait booklets, and PDFs built from HTML/CSS/SVG and exported with deterministic layout QA. Use when the user asks to create, typeset, lay out, or export a technical booklet, academic editorial, article carousel, research brief, or field-note publication (青稞风格排版, 3:4 轮播, 论文小册子, 手绘图解文章, 多页 PDF)."
---

# Qingke Editorial

Build publication-quality, editable editorial artifacts from supplied technical content. The house look is a minimal Chinese technical magazine / research field note: white paper, ink serif type, restrained Qingke-teal accents (`#8FDCD4`), asymmetric two-column pages, hand-drawn linework, official Qingke character assets, and diagrams that explain.

## Read this first

Read only the references the current step needs. Do not load everything by default.

| File | Read when |
| --- | --- |
| [`references/content-craft.md`](references/content-craft.md) | before outlining, choosing a page count, compressing, highlighting, or writing margin notes and captions |
| [`references/design-system.md`](references/design-system.md) | before any HTML/CSS: canvas, palette, type, characters, page anatomy, required QA hooks |
| [`references/components.md`](references/components.md) | when building a heading, note, figure, table, metric strip, check line, footer, or closing module |
| [`references/diagrams-and-sketches.md`](references/diagrams-and-sketches.md) | before choosing a visual carrier or drawing an SVG/table with hand-drawn linework |
| [`references/rendering-and-qa.md`](references/rendering-and-qa.md) | before rendering, interpreting QA output, manual inspection, and delivery |

Run the renderer with:

```bash
# run from the project directory; adjust the skill path if installed elsewhere
node ~/.agents/skills/qingke-editorial/scripts/render_cards.mjs --html editorial.html --out dist
```

The renderer lives under the installed skill, while `editorial.html` belongs to the project, so point at the script explicitly. It needs Node.js 22+ (built-in WebSocket) and a local Chrome/Chromium; there are no npm dependencies. Its options, hard gates, and advisory warnings are documented in `references/rendering-and-qa.md`.

## 1. Non-negotiable rules

- **Content fidelity first.** Preserve the source's claims, terminology, numbers, units, equations, caveats, and attribution. Never invent results, citations, affiliations, quotes, or technical details. Editorial interpretation must be labeled as such.
- **No silent meaning changes.** Cutting for length is fine only when the meaning survives. A caveat that changes a conclusion is not cuttable. Record material omissions.
- **Editable, not made-up.** The publication is built from structured text with HTML/CSS/SVG so text, diagrams, and layout remain editable. Never rasterize the whole publication during authoring, do not put text inside generated images, and use real text with installed fonts rather than simulated glyphs.
- **House identity, not a borrowed template.** White paper, ink serif, Qingke teal, hand-drawn linework. Unless the user explicitly requests another brand system, do not substitute another editorial skill's accent color, dark overview, card grid, or illustration style.
- **Official characters stay official, in full colour.** Use the supplied `assets/qingke-*` files as-is, in their original full colour. Never redraw, re-pose, or AI-regenerate the researcher or mascot; never desaturate, duotone, or recolour them.
- **Each idea gets one representation.** Conceptual diagrams are redrawn in the house hand-drawn style; insert a source image only when it carries information the redraw does not. See the source-image rule in `references/content-craft.md`.
- **Rigid structure supports, never replaces, the argument.** The recurring page furniture is consistent, but the middle modules follow the page's idea. Do not pad pages or copy the same module sequence onto every page.
- **Show every line as drawn.** Figures, frames, rules, and table rules use hand-drawn ink linework. Text, markers, and flat fills stay crisp.
- **Check every page visually.** A successful render is not proof of correct pagination, legibility, or editorial quality.

## 2. When to use this skill

Use for:

- technical article visualisations and paper explainers;
- multi-page editorial booklets and research briefs;
- talk / AMA transcripts turned into visual reading material;
- reports and field-note style publications;
- X / WeChat / 小红书 3:4 article carousels;
- editorial posters when the content is text-heavy.

Do not use it as the default for:

- a single photographic campaign image;
- interactive data dashboards;
- slide decks that need presentation pacing;
- source material that has not been supplied and cannot be accessed.

## 3. Inputs and defaults

Identify from the request:

- `source_content`: Markdown, text, PDF, URL, or transcript;
- `output_type`: booklet, article carousel, report, or single cover;
- `language`: default to the source language;
- `page_size`, `page_count`: infer; see below;
- `assets`: supplied figures, logos, photos, avatars, fonts, plus this skill's `assets/qingke-*` files;
- `output_formats`: default PDF + per-page PNG + editable HTML + structured content file.

Defaults:

```text
carousel (3:4)      1200 × 1600 CSS px, PNG 1800 × 2400 at 1.5×, 6–10 pages (up to 18)
portrait booklet    1240 × 1754 CSS px (A4 ratio), PDF + PNG, 8–12 pages (up to 18)
cover               white paper; ink type; one highlight; researcher illustration;
                    author / source / date; opening diagram; optional contents / metric strip
palette             ink #171717 · muted grey · hairline #b9b9b9 · white · teal #8FDCD4
page skeleton       cover → numbered content pages → closing / disclosures
```

There is no page-count target to hit. Let the source density decide; merge pages when content cannot fill one, and split into a series above 18 pages rather than padding. On the cover, the main title should preserve the source title or a recognizable shortened core of it (see `references/content-craft.md`).

A standalone single-cover export is exactly one `.page.cover`; it may omit the running head, footer, page mark, and self-check line. If it keeps a runhead or footer, those still carry the `1 / 1` mark and the footer a clickable link. A multi-page artifact still gives its cover a footer and page mark.

If a critical choice is missing, choose a sensible default and state it briefly. Ask only when proceeding would materially risk producing the wrong artifact. Check installed fonts and assets; do not silently rely on a fallback that changes between machines.

## 4. Workflow

Copy this checklist into your task list and tick it off as you work:

- [ ] Read the full source; download and inspect every embedded image.
- [ ] Write the content map and page plan.
- [ ] Build pages with the house skeleton and QA hooks.
- [ ] Finish highlights, margin notes, diagrams, and captions.
- [ ] Render; fix all hard QA failures.
- [ ] Visually inspect every page, then revise and re-render.
- [ ] Deliver the editable source, exports, and delivery note.

1. **Inspect the source.** Read the complete supplied material. Extract title, authors, dates, claims, evidence, numbers, caveats, equations, references, and image URLs. **Download and inspect every embedded source image** before designing. Follow the extraction and source-image rules in `references/content-craft.md`.
2. **Build the content map.** Write a `content.json` or equivalent: thesis, sections, key claims, evidence, diagram ideas, references. Preserve claims and caveats; mark editorial synthesis.
3. **Plan pages.** Let density and argument decide the count. Give each page one load-bearing idea; decide which pages carry a diagram, table, or closing map. Check that every page earns its place. If the user supplied a visual reference, tear it down before drawing: record its page size/ratio, margins, column widths, type scale, color roles, recurring devices, diagram conventions, and character placement. Do not copy its wording, logo, or artwork.
4. **Write the editorial layer.** Compress, highlight the factual spine, write concrete margin notes with no restatement, and write takeaway captions. See `references/content-craft.md` and `references/components.md`.
5. **Build HTML/CSS.** Use the house page skeleton and QA hooks in `references/design-system.md`: `.page`, `.runhead`, `.foot`, `.check`, `.main`, `.margin`, `.spacer`. Use reusable components from `references/components.md`. Do not invent new hooks for the page frame or footer.
6. **Draw the figures.** Choose the carrier that matches the mechanism, redraw in hand-drawn SVG, draw the ink frames/rules with the filter system, and check labels and captions. See `references/diagrams-and-sketches.md`.
7. **Insert source images only after the source-image decision.** Duplicate concepts stay hand-drawn; photos, UI screenshots, data-bearing paper figures, and portraits may be inserted with numbered captions and credits.
8. **Render.** Run the bundled renderer (see “Read this first”). Fix every hard failure, inspect advisory warnings, and remove stale page images. Use the checks in `references/rendering-and-qa.md`.
9. **Inspect visually.** Build a contact sheet, then inspect the cover, the densest page, table/figure pages, margin columns, characters, and closing page at full size. Never inspect only the thumbnail.
10. **Revise and re-render.** Fix content, pagination, type, diagrams, or spacing at the right level; do not just shrink text. Re-run QA after changes.
11. **Deliver.** Follow the output contract, including the editable source and a delivery note. State what was checked and what could not be verified.

If the user supplies a visual reference, use it for layout, hierarchy, and visual language only. Recreate the general design principles with original assets.

## 5. Compact QA checklist

Content:

- Title, author, source, dates, and attribution are correct.
- Numbers, units, terms, equations, and caveats match the source.
- The highlighted claims form a coherent factual spine; margin notes add information rather than repeat.
- Captions state a takeaway.
- Source images were inspected; inserted/skipped decisions are recorded.
- Editorial synthesis is labeled.

Layout and visual:

- Every page fits; no clipping, overlap, accidental blank pages, or detached captions.
- Page marks run `1 / N` … `N / N` and match the real count.
- Every content page has the skeleton: running head, page mark, main + margin columns, bottom self-check, footer with a clickable link. A standalone one-page cover may omit these.
- Content figures and tables are numbered by section and cited by number.
- Linework is hand-drawn; text and markers are crisp; no second accent, no drop shadows or rounded cards, and no decorative gradients (the flat marker band is the only permitted gradient).
- Teal stays within budget: ≤3 markers per page, ≤2 diagram elements, ≤1 accent table row.
- Official character assets are intact and uncropped; every interior page carries one character device (usually the mascot). The cover may additionally carry the researcher and a small mascot colophon.
- The closing page carries source/reference links and the disclosure of redraws or editorial synthesis.

Export:

- The PDF opens with the expected page count and size.
- The PNGs match the PDF and page count; no stale page files.
- Links work; fonts are embedded or available; the PDF has selectable text.
- The HTML and assets reproduce the publication.

## 6. Final instruction

The goal is not to make every page look like an AI-generated poster. The goal is a coherent, readable, technically faithful editorial publication that feels designed by an experienced science editor and typesetter.

When in doubt: preserve the source, simplify the visual, improve hierarchy, make diagrams clearer, keep the page white, use teal sparingly, and keep every output reproducible.

---

The references in this skill adapt craft ideas from the MIT-licensed [`howoneai/textbook-cards`](https://github.com/howoneai/textbook-cards) project — notably deterministic QA, progressive-disclosure documentation, a factual highlight spine, and zero-restatement margin notes. The Qingke palette, character assets, page furniture, and hand-drawn ink system remain this skill's own.
