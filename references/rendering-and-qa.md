# Rendering and QA

Read this before rendering, interpreting QA output, or delivering files. The bundled renderer is deterministic and dependency-free; the hard gates catch broken pages, while the advisory checks point to composition choices you still have to judge visually.

## Contents

1. Implementation architecture
2. Print CSS and page overflow
3. Render and QA in one pass
4. What the gates mean
5. Manual inspection
6. Export checks
7. Output contract
8. Pitfalls

## 1. Implementation architecture

The skill itself contains:

```text
qingke-editorial/
├── SKILL.md
├── assets/                  # official Qingke character files
├── references/              # this file and the other craft references
└── scripts/
    └── render_cards.mjs     # render PNG/PDF + QA, no npm dependencies
```

A project using the skill can be as small as:

```text
<project>/
├── editorial.html           # editable source, inline CSS and SVG
├── content.json             # structured editorial content
├── assets/                  # copied official characters + source images
└── dist/
    ├── pages/page-01.png …
    ├── editorial.pdf
    └── qa-report.json
```

A larger project may split CSS, templates, and diagrams into `src/`; the contract remains the same: `.page` containers, `.foot`, `.check`, and real text.

Use a small, understandable stack: Node.js, static HTML, CSS, inline or external SVG, and a Chromium-based browser. The bundled script talks to Chrome over the DevTools Protocol directly and needs no npm install. If a project already owns a Playwright/Puppeteer pipeline, it can keep it, but it should reproduce the QA hooks and checks below. Avoid a heavy frontend framework unless the user explicitly wants an interactive editor.

## 2. Print CSS and page overflow

For a fixed-page design, size `.page` explicitly and give the print stylesheet zero margins; padding already belongs inside `.page`:

```css
@page { size: 1200px 1600px; margin: 0; }

@media print {
  html, body { background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .page { break-after: page; page-break-after: always; }
  .page:last-child { break-after: auto; }
  .keep-together, figure, table, .callout { break-inside: avoid; page-break-inside: avoid; }
  h1, h2, h3 { break-after: avoid; page-break-after: avoid; }
}
```

For a flowing A4 booklet, use physical page margins, Paged.js or browser pagination, and validate each generated page:

```css
@page { size: A4 portrait; margin: 15mm 16mm; }
```

Never solve overflow by blindly shrinking all text. Instead:

- identify the overflowing block;
- shorten or relocate content without changing meaning;
- rebalance columns;
- adjust spacing modestly;
- split the section across pages if necessary;
- only then make small typography adjustments.

Do not allow clipped text, orphan headings, isolated one-line paragraphs, captions detached from figures, images covering text, footer collisions, or unexpected blank pages.

The bundled exporter is for fixed-page documents. It sets the PDF paper size to the `.page` dimensions at 96 dpi and injects print rules that put one `.page` on each PDF page, regardless of the document's own `@page` rule. Keep all visible content inside `.page` containers; stray text outside them can add a PDF page.

## 3. Render and QA in one pass

From the project directory, pointing at the installed skill's script:

```bash
S=~/.agents/skills/qingke-editorial/scripts/render_cards.mjs
node "$S" --html editorial.html --out dist
```

Common variants:

```bash
# QA only, no images or PDF
node "$S" --html editorial.html --out dist --no-png --no-pdf

# Export PNG at 1.5× (the default) and fail on any warning
node "$S" --html editorial.html --out dist --scale 1.5 --strict

# Override the void heuristics
node "$S" --html editorial.html --out dist --max-void 120 --max-edge-void 260
```

Options (run `--help` for the current list):

| Option | Meaning |
| --- | --- |
| `--html <file>` | HTML source, default `editorial.html` |
| `--out <dir>` | output directory, default `dist` |
| `--pages-dir <name>` | PNG folder inside `--out`, default `pages` |
| `--pdf <name>` | PDF filename inside `--out`, default `editorial.pdf` |
| `--scale <n>` | PNG pixel density, default `1.5` |
| `--width/--height <px>` | assert the `.page` size |
| `--chrome <path>` | explicit Chrome/Chromium; otherwise auto-detected |
| `--no-png`, `--no-pdf` | skip that export |
| `--max-void <px>` | advisory leftover-space threshold for content pages, default 120 |
| `--max-edge-void <px>` | advisory threshold for cover/closing pages, default 260 |
| `--strict` | treat advisory warnings as failure (exit 2) |

Requirements: Node.js 22 or newer (built-in WebSocket) and a local Chrome/Chromium. The script launches its own browser, so no pre-started remote-debugging instance is required. It works from a `file://` URL and sets `--allow-file-access-from-files`. Set `QINGKE_DEBUG=1` to print phase timings to stderr when diagnosing a slow run.

Outputs:

- `pages/page-01.png` … at the requested scale;
- `editorial.pdf` (borderless, print backgrounds enabled; one PDF page per `.page`, sized from the `.page` boxes);
- `qa-report.json` with per-page metrics, hard failures, warnings, SVG clips, orphan cells, and stale-page diagnostics.

Exit codes: 0 = pass (warnings allowed unless `--strict`); 2 = hard QA failure or strict warning; 1 = invalid input, structural error, or runtime error.

**Stale files are a real delivery risk.** The renderer writes the current pages but does not delete older PNGs. If a booklet shrinks from 7 to 6 pages, `page-07.png` may remain. The script reports stale `page-*.png` files as a warning (and as a failure under `--strict`). Use a clean output directory or remove stale pages before delivery.

If you need a custom renderer, reproduce the house hooks: capture each `.page` by its own box, wait for `document.fonts.ready` and all images, and run the same checks.

## 4. What the gates mean

### Structural errors (exit 1, no QA report)

- HTML path missing, Chrome unavailable, or browser/DevTools failure;
- no `.page` elements;
- `.page` boxes of different sizes;
- `--width`/`--height` assertion fails.

The script cannot run page-level checks before these are resolved. Fix the document structure or environment first.

### Hard QA failures (exit 2, written to `qa-report.json`)

- page overflow: `scrollHeight > clientHeight` or `scrollWidth > clientWidth`;
- missing `.foot`, or a footer positioned outside the page (except on a standalone single-page cover);
- footer page mark does not equal the real `n / N` (except on a standalone single-page cover);
- a content page missing `.runhead`, or a runhead page mark that does not match `n / N`;
- a footer that exists but has no clickable link;
- a content page (not cover, not closing) missing `.check`;
- an image that failed to load, or a font in error state;
- SVG `<text>` extending outside its SVG box;

These are real breakage in rendered pages. Fix them before inspecting aesthetics.

A document with exactly one `.page.cover` is treated as a standalone cover: the footer requirement and the footer page-mark check are waived, and no `.check` line is required. If a footer is present its clickable link is still required; if a runhead is present it must still show the correct `1 / 1` mark. A multi-page artifact still follows the full skeleton.

### Advisory warnings

- large leftover `.spacer` height: over 120 px on a content page, or over 260 px on cover/closing (both configurable);
- table cells whose last line is narrower than 42 px (possible orphan character or word);
- stale page images in the output folder.

Warnings need a visual judgment. A large void may be deliberate whitespace; an orphaned cell may be acceptable for a short numeric value. Do not mechanically "fix" a warning by shrinking type or by forcing columns to equal heights.

**Do not import another skill's fixed column-alignment threshold.** This house intentionally uses an asymmetric main column and margin column whose content naturally ends at different heights. The two stored example booklets (RSI 8 pages and sandbox 9 pages) pass every hard gate while their column-bottom differences range from roughly 12 px to more than 600 px. The script reports the difference for diagnosis only. The textbook-cards project's ≤14 px hard gate is not appropriate here.

Likewise, its fixed 18–42 px leftover-space window is not a house rule. Our pages often use deliberate breathing room; the script's void checks are just prompts to look.

### Calibration note

When the renderer and these checks were introduced, the stored RSI and sandbox examples passed all hard gates. RSI still had table-orphan-cell diagnostics; sandbox had orphan-cell diagnostics and a 142 px / 194 px spacer on two pages. Those remain warnings, not failures, because they do not break legibility. Use the examples as a sense of scale, not as a claim that old pages are perfect.

Automated limits: the script checks HTML `<img>` elements and stylesheet font errors, not whether a system font (e.g. Songti SC) actually resolved. It also does not inspect CSS background images. Check type and imagery visually.

## 5. Manual inspection

QA numbers do not replace looking. For every delivery:

1. Build a contact sheet (for example 3 × 2 pages) and inspect the set for rhythm, density, and consistency.
2. Open the cover at full size. Check title line breaks, highlighted phrase, author/source line, character cropping, and metric wrapping.
3. Open the densest content page and the page with the most tables or diagrams at full size. Look for clipped labels, detached captions, marker descenders, widows/orphans, and page-mark errors.
4. Inspect each margin column: is every note aligned with the claim it supports, and does any of it restate the main column?
5. Check character assets: official files, not redrawn; not cropped; not covered by text; consistent size.
6. Verify the closing page: references, source note, editorial-disclosure text, check quiz, footer, and page mark.
7. Only then fix issues and re-render. A successful first render proves nothing about page quality.

If you want a thumbnail sheet, a small Python/Pillow script is fine. Do not judge only by the thumbnail: marker and label defects disappear at small sizes.

## 6. Export checks

When the tools are available:

- PDF: verify page count and page size (`pdfinfo`), inspect that the text layer exists (`pdftotext` on a sample page), and check that fonts are embedded (`pdffonts`). Chrome typically embeds subset CFF/Type 3 glyphs; that is acceptable for screen and normal print, but a typography-heavy print run should be proofed by a prepress specialist.
- PNG: verify one image per page at the expected pixel dimensions; the 3:4 default at 1.5× is 1800 × 2400.
- Links: confirm footer/source links are clickable in the PDF. Opening the HTML and checking the anchors is not the same as checking the PDF annotations.
- Text/selection: the PDF should contain selectable text, not only images. Do not flatten the whole page to satisfy a layout problem.
- Source images: confirm credits and captions survived the export.

The bundled script does not validate PDF internals or prepress properties (bleed, trim, color profile). If a PDF library or CLI is unavailable, state what was checked and what was not; do not claim links/fonts were verified.

## 7. Output contract

Unless the user asks otherwise, deliver:

- `editorial.pdf` — rendered multi-page PDF (prepress checks remain manual);
- `pages/` — one high-resolution PNG per page;
- `editorial.html` — editable HTML version;
- the project folder with `content.json`, CSS, SVG, and assets needed to reproduce the output;
- `qa-report.json` when the bundled renderer was used.

Also provide a short delivery note:

- page count and dimensions;
- export formats and scale;
- any content omitted or condensed, and any title change;
- unavailable fonts or assets;
- source images considered, inserted, or skipped as duplicates of hand-drawn figures;
- a plain statement of what QA was run and what was inspected visually;
- any assumptions.

Do not claim an artifact is editable if only a flattened image was produced.

## 8. Pitfalls

- **Mascot too large or centred.** It belongs at ~8–10% of page width, top-right, with a dashed arrow; never beside the title and never overlapping text. The cover may carry the main researcher plus a small mascot colophon; interior pages carry one character device.
- **Sidebar repeating the main text.** The margin earns its space with sources, numbers, caveats, and tangents. If it restates the body, delete it.
- **Caption without a takeaway.** `图 3.1 架构图` is not a caption. State what the reader should conclude.
- **Accent flooding.** Teal marks the factual spine, the chosen option, the focal node. Body text stays ink; if a paragraph needs emphasis, rewrite it.
- **Image dumping or duplicate figures.** A screenshot of a diagram that is already redrawn is not a supplement. Insert the source image only when it carries information the redraw does not (photo, UI screenshot, paper figure with data, portrait); otherwise keep the hand-drawn version and cite the source.
- **Vector-perfect frames.** Perfectly straight rectangle borders and geometric triangle arrowheads make a diagram look like a default chart. Redraw them as hand-drawn paths, or the page breaks the field-note illusion.
- **Cards, shadows, rounded corners, decorative gradients.** The house is flat: square corners, hairlines, dashed boxes, white paper. These effects read as "template" and break the field-note feel. The flat marker band is the only permitted gradient.
- **Missing bottom self-check.** It is the device that turns a page into a field note: one actionable question derived from that page's argument.
- **Running head / page mark inconsistency.** Same position, same size, same rule weight on every page; page marks must equal the real count. A stale page image after a page-count change is the same class of error.
- **Dropping the numbering.** Sections 1–7, figures 图 X.Y, tables 表 X.Y. Numbering is what lets the lede and sidebar cite the body.
- **Mixing English display type with Chinese body at the same weight.** Latin display stays serif; Latin inside Chinese body stays serif too; code tokens only in mono.
- **Empty meta-furniture.** "阅读方式", "N 页微教材", badges about the format, and generic "读完有什么感受" self-checks add noise. Replace them with a real map, a concrete check, or nothing.
- **Rigid module repetition.** If every page is title + lede + diagram + note + check, the publication reads like a template. Vary the middle modules according to the argument while keeping the house furniture consistent.
