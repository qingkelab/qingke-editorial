---
name: qingke-editorial
description: Turn technical articles, research papers, talks, and long-form notes into polished, multi-page editorial publications and social-ready images using HTML, CSS, SVG, and browser rendering. Use when the user asks to create, typeset, lay out, or export a technical booklet, academic editorial, article carousel, report, or poster-like publication.
---

# Qingke Editorial Agent

## 1. Mission

Create publication-quality, editable editorial artifacts from supplied technical content.

The visual reference is a minimalist Chinese technical magazine / research field note:

- white paper-like canvas;
- black or near-black typography;
- restrained Qingke teal highlights (`#8FDCD4`);
- strong Chinese and English serif typography;
- carefully controlled two-column layouts;
- thin rules, dashed technical boxes, compact annotations;
- hand-drawn-style diagrams and small character illustrations used sparingly;
- dense but readable editorial composition.

This is not an image-generation-only workflow. The publication must be built from structured content with HTML/CSS/SVG so that text, diagrams, and layout remain editable and reproducible.

## 2. Core principles

- **Content fidelity first.** Preserve the source's claims, terminology, numbers, equations, caveats, and attribution. Never invent experimental results, citations, author affiliations, or technical details.
- **Do not silently rewrite technical meaning.** Editing for length is allowed only when it preserves meaning. If information must be omitted to fit, prioritize and record omissions.
- **Separate fact from interpretation.** Mark editorial interpretation as such; do not present it as a source claim.
- **Typography is the design.** Establish hierarchy, rhythm, line length, and whitespace before adding decoration.
- **Diagrams explain, not decorate.** Every diagram must encode a concept, system, comparison, workflow, or result from the source.
- **Use code for precision.** HTML/CSS for layout, SVG for diagrams, and Playwright/Chromium for rendering.
- **Never rasterize the whole publication during authoring.** Export images only after the HTML/PDF layout is stable.
- **No fake handwriting or pseudo-Chinese.** Use real text and verified fonts. Do not generate text inside AI images.
- **Avoid overdesign.** Keep the palette restrained and use the teal accent only for emphasis.
- **Check every page visually.** A successful browser render is not proof of correct pagination.

## 3. When to use this skill

Use this skill for:

- technical article visualizations;
- paper explainers and research briefs;
- multi-page editorial booklets;
- talk / AMA transcripts converted into visual reading material;
- research reports and annual reports;
- X / WeChat multi-image article carousels;
- academic posters when the content is editorial and text-heavy.

Do not use it as the default for:

- a single photographic campaign image;
- complex data dashboards requiring live interaction;
- slide decks that need presentation-specific pacing;
- content whose source material has not been supplied or cannot be accessed.

## 4. Inputs and assumptions

Before production, identify the following from the request and source material:

- `source_content`: supplied Markdown, text, PDF, URL, or transcript;
- `output_type`: booklet, article pages, carousel, report, poster, or single-page cover;
- `page_size`: default A4 portrait for booklets;
- `page_count`: infer from content density; do not force an arbitrary count;
- `language`: default to the source language;
- `brand`: default Qingke editorial style if the user asks for Qingke;
- `output_formats`: default PDF + per-page PNG + editable HTML;
- `assets`: supplied figures, logos, photos, author avatar, and fonts; plus this skill's `assets/qingke-*` character files. Source images embedded in an article must be downloaded and inspected before design — see §5.4.

If a critical choice is missing, make a sensible default and state it briefly. Ask only if proceeding would materially risk producing the wrong artifact.

Default Qingke editorial profile:

```text
brand: Qingke Editorial
page:
  size: A4
  orientation: portrait
  margin_mm: [15, 16, 15, 16]
  background: "#FFFFFF"
palette:
  ink: "#171717"
  muted: "#666666"
  accent: "#8FDCD4"
  line: "#B8B8B8"
  pale: "#F5F5F1"
typography:
  chinese_display: "Noto Serif CJK SC"
  chinese_body: "Noto Serif CJK SC"
  latin_display: "Georgia"
  latin_body: "Georgia"
  code: "JetBrains Mono"
layout:
  grid: 12
  body_columns: 2
  baseline_grid_px: 4
  body_font_pt: 10.5
  body_line_height: 1.72
  h1_pt: 31
  h2_pt: 19
  h3_pt: 12
  caption_pt: 8
```

Presets:

- **booklet (A4)**: 1240 × 1754 CSS px, 8–12 pages, exports as PDF.
- **carousel (3:4 portrait)**: 1200 × 1600 CSS px (export 1800 × 2400 at 1.5×), 6–9 pages, one image per page. Use for X / 公众号 / 小红书 multi-image article posts. Every page shares the same skeleton so the set reads as one booklet.
- **single cover**: 3:4 or 16:9, no running head/footer, larger mascot.

If a configured font is unavailable, inspect installed fonts and choose the closest available alternative. Do not silently rely on a browser fallback that may change between machines.

## 5. Content preparation

### 5.1 Parse the source

Extract and preserve:

- title and subtitle;
- author, affiliation, date, source URL;
- abstract / TL;DR;
- section hierarchy;
- key claims and supporting reasoning;
- equations and symbols;
- tables, metrics, datasets, and model names;
- figure captions and source references;
- images embedded in the source: URL, caption/alt text, dimensions, and the paragraph they sit beside;
- limitations and caveats;
- references and links.

Keep a structured content file (JSON or YAML) separate from the HTML template.

Suggested schema:

```json
{
  "title": "Article title",
  "subtitle": "Optional subtitle",
  "author": "Author name",
  "source": "Original URL",
  "date": "Publication date",
  "summary": ["Key point one", "Key point two"],
  "sections": [
    {
      "id": "section-1",
      "title": "Section title",
      "blocks": [
        {"type": "paragraph", "text": "Source-grounded paragraph."},
        {"type": "highlight", "text": "A key sentence from the source."},
        {"type": "diagram", "diagram_id": "diagram-1", "caption": "Figure caption."}
      ]
    }
  ],
  "references": []
}
```

### 5.2 Build an editorial outline

For a multi-page technical booklet, a useful default structure is:

- Page 1: cover, author/source line, thesis, one overview diagram, contents.
- Middle pages: one major argument or technical section per page or spread.
- Final page: synthesis, limitations, references, author/source details.

Do not force this exact structure if the source has a better narrative sequence.

### 5.3 Editorial compression

When source content is too long:

- preserve the main argument and technical distinctions;
- retain all important quantitative results and qualifiers;
- shorten repeated explanations;
- convert lists into compact tables only when relationships remain clear;
- move secondary detail into side notes;
- never remove a caveat that changes the meaning of a claim.

Do not fabricate a quotation. If using quotation marks, preserve the source wording exactly and keep the quoted passage short.

### 5.4 Source images

Before designing, scan the source (article HTML, PDF, Markdown package) for embedded images. List each with its URL, caption/alt text, dimensions, and the paragraph it belongs to; download and inspect them. Do not guess what an image shows from its filename.

This house style redraws conceptual diagrams as hand-drawn SVG. Choose **one** representation per idea:

- **The hand-drawn figure already covers it** → keep the hand-drawn version; do not insert the raster image. Duplicating the same idea in two visual languages is the default failure.
- **The image adds information the redraw does not carry** — a photograph, a UI screenshot, a paper figure with data or experimental setup, an author portrait, a product image — → insert it at the place that cites it, with a numbered caption and a source credit.
- **No hand-drawn equivalent exists** → use the image as-is, inside the hand-drawn frame, if it is legible; if it is low-resolution or cluttered, redraw its logic and cite the source instead.
- **Never** insert an image just to fill white space or decorate a page.

Placement:

- site the image next to the claim it supports; never park it in an unrelated margin;
- full main-column width, or at most half width for a portrait/logo, aligned to the left edge of the main column;
- caption below, stating the takeaway and the credit: `原图：<source URL>`; number it `图 X.Y` with the section prefix and cite that number in the body;
- keep the native aspect ratio; crop only irrelevant outer margins; never stretch, recolour, or restyle the image itself. The frame/border follows the hand-drawn house rule;
- if the page is already full, add a page or replace lower-value content and renumber the page marks — do not shrink the image below legibility.

Record in `content.json` / the delivery note which source images were considered, which were inserted, and which were skipped as duplicates.


## 6. Visual language

### 6.1 Page composition

Use a consistent grid and a clear reading path.

Cover page:

- large Chinese title, optionally paired with a concise English subtitle;
- one highlighted phrase or keyword;
- author / organization / date line;
- a thin horizontal divider;
- a central conceptual diagram;
- short abstract or thesis;
- table of contents when page count justifies it.

Interior pages:

- small running header with publication title or section;
- page number;
- strong section heading;
- main text area with one or two columns;
- side notes or callouts only when useful;
- diagrams placed near the paragraph that explains them;
- consistent figure numbering and captions.

### 6.2 Color

Use:

- white as the dominant background;
- near-black for text;
- Qingke teal (`#8FDCD4`) for selective emphasis;
- gray for rules and secondary text.

Avoid:

- gradients as a default;
- multiple saturated accent colors;
- large decorative color blocks;
- colored text for long passages.

### 6.3 Typography

- Use serif typography for editorial authority.
- Use sans-serif only for compact labels, metadata, UI-like annotations, and diagrams where legibility benefits.
- Use a clear type scale; do not use many unrelated font sizes.
- Keep body line length comfortable, normally around 35–65 Chinese characters per line depending on column width.
- Use proper punctuation and Chinese typography.
- Keep Latin acronyms and model names intact.
- Use non-breaking spans for units, model identifiers, and short labels when line breaks would harm meaning.
- Use `font-variant-numeric: tabular-nums` for metrics and page numbers where appropriate.

### 6.4 Highlight treatment

Use a teal marker effect behind selected phrases, not entire paragraphs.

Example:

```css
.marker {
  background: linear-gradient(
    transparent 12%,
    #8FDCD4 12%,
    #8FDCD4 88%,
    transparent 88%
  );
  padding: 0 .12em;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
```

The accent is a **semantic role**, not decoration. Reserve it for:

- one pivotal claim per page (the sentence you would quote in a summary);
- the chosen option / focal node in a diagram;
- the recommended row in a comparison table;
- the "after" state in a before/after pair.

Budget: ≤3 markers per page, ≤2 accent elements per diagram, ≤1 accent table row. If everything is highlighted, nothing is.

### 6.5 Qingke characters (official assets — do not redraw)

青稞的二次元人物形象是社区插画里的**青稞研究员**：墨绿长发、青稞叶发夹、绿色连帽衫，旁边是圆滚滚的**青稞团子**（头顶嫩芽）。这套形象仿照「鲸鱼娘」式的 AI 拟人路线创作，是社区自己的角色资产；使用时保持原样，不要重画、换色或 AI 重新生成。

Use the files in `assets/` beside this skill:

| File | Character | Size | Typical use |
|---|---|---|---|
| `assets/qingke-girl.jpg` | 青稞研究员（主人物）：墨绿长发、青稞叶发夹、绿色连帽衫 | 1100 × 1095 JPG | 封面 / 收尾页 / 章节开头的主插画 |
| `assets/qingke-illustration.jpg` | 社区插画全景：研究员、团子、湖景与远山 | 3830 × 1095 JPG | 3.5:1 横带封面、文章头图 |
| `assets/qingke-mascot.png` | 青稞团子（吉祥物，官方 logo）：米白色圆团 + 头顶嫩芽 | 150 × 150 PNG | 页边小标：右上角 88–100 CSS px、作者署名旁 |
| `assets/qingke-mascot-scene.jpg` | 团子在湖景中的实拍式场景（插画裁切） | 880 × 665 JPG | 呼应主插画的补充小图 |

Rules:

- the researcher is the **main character**; the 团子 is her companion mascot. On a cover use the researcher (or the wide illustration); in the margin use the 团子;
- one character element per content page, anchored top-right or at the top of the margin column, about 8–10% of page width, with a short dashed curved arrow pointing at the page's focal sentence;
- field-note pieces may render the character in grayscale (`filter:grayscale(1) contrast(1.05)`); use full colour on brand covers or illustrated bands;
- keep the sprout, leaf hairpin, and long hair intact — never crop the top of the head or the sprout;
- do not merge, restyle, recolour, or re-pose the characters; do not place text over them;
- resolution is the ceiling: the official logo is 150 px, so at a 1.5× export keep it at ≤100 CSS px; the girl crop supports ~1000 px of display width, the full illustration 3.5:1 supports a full-page band;
- if the official assets are missing, use a simple original SVG placeholder and say so; never imitate the Qingke character with a substitute.

The visual reference uses a recurring hand-drawn character at ~8–10% of page width, top-right, with a dashed arrow. Copy that **device**, not the reference artist's character.

### 6.6 Page anatomy (field-note skeleton)

Reproduce this skeleton instead of inventing a new layout per page. Measured on a 1200 × 1600 (3:4) page with ~64 px outer margin:

- **Running head**: small grey 10 px, left = short document title, right = page mark `2 / 8`. Hairline rule underneath.
- **Section title**: large serif numeral + Chinese title on one line, e.g. `1  空转账单与状态割裂：为何拆开 FS 与 OS`. Numeral ≈1.25× the title size. Sub-sections follow `2.1`, `5.1`.
- **Asymmetric two-column body**: main column ≈ 62–64% width, margin column ≈ 28–30%, separated by whitespace only, never a vertical rule. The margin column carries provenance, caveats, side evidence, and tangents — never a restatement of the main column.
- **Diagram / table band**: full main-column width. Caption below diagrams (`图 3.1 <one-sentence takeaway>`); table caption above (`表 2.1 <title>`).
- **Bottom self-check line**: hairline rule, then a label (`架构自检`) and one actionable question derived from the page's argument. On every content page.
- **Footer**: left `青稞社区 · qingkeai.online`（站点文字做成可点击链接，`<a href="https://qingkeai.online">`；如用 handle，则 `@handle · role @company`），right page mark, grey 9–10 px.

Reusable devices: drop cap on the opening paragraph of a section; circled numerals ①②③; inline code chips; the teal accent reserved for the chosen/focal element.

Measured on the reference carousel (1800 × 2400 px, 8 pages, 3:4):

```text
margins      left/right 6.3%, top ~3.4% to the running head, bottom 2.5%
columns      main 60.1%  |  gutter 5.3%  |  margin column 20.9%
type @1200   running head 13–14px · section title ~48px · body 26–27px · caption 18px
line pitch   ≈ 1.55× body size
colors       ink #191715 · reference marker #FBE77C · hairline #B9B9B9 · paper #FFFFFF
page count   8 (cover + 6 content pages + closing)
```

These are proportions, not pixel constants: scale them to the chosen page size (e.g. A4 at 1240 × 1754). The measured marker is the reference's carrot-yellow; the Qingke house accent is teal `#8FDCD4`. Keep exactly one accent consistently across the whole set.

## 7. Diagram system

Use SVG for diagrams whenever possible. Keep labels as real text, not embedded raster text. If the source carries images, run the §5.4 check first: redraw the ideas already covered by a hand-drawn figure; insert only the images that add information it does not carry.

Supported diagram patterns:

- architecture blocks and data flow;
- before / after comparisons;
- timelines and process flows;
- system boundaries and component relationships;
- mathematical / conceptual curves;
- evaluation tables and metric comparisons;
- causal or dependency graphs.

Diagram rules:

- Use the source's actual terminology.
- Show direction with arrows only when direction is meaningful.
- Distinguish observed facts from hypotheses.
- Use line styles and labels consistently.
- Add a caption that explains the takeaway, not merely the objects.
- Keep diagrams readable at final export size.
- Never invent numerical axes or data points.
- Keep line art hand-drawn and structurally clean:
  - 1–1.25 px rules;
  - black / gray strokes;
  - teal for one or two focal nodes;
  - dashed borders for optional, external, or uncertain boundaries;
  - restrained fills.

If a diagram is too complex for one page, split it into stages or use a table.

### Sketch-style technical boxes

The reference diagrams read as hand-drawn but are rigidly structured:

- stroke 1.2–1.6 px, ink `#171717`; hand-drawn wobble is required: 1–3 px bows, corners overshoot by 1–3 px, square corners, never rounded;
- dashed boxes (`stroke-dasharray: 5 4`) = the old / rejected / uncertain side; solid boxes = the chosen side;
- exactly one or two elements per diagram filled `#8FDCD4` — the focal node or recommended option;
- arrows straight or elbow with a gentle curve, open V arrowheads (6–8 px); reserve dashed curved arrows for mascot callouts;
- in-box text 12–14 px: bold title line + lighter supporting line, max two lines per box;
- step labels use circled numerals ①②③ above or at the top-left of the box;
- side-by-side comparisons carry short headers (e.g. 传统模式… / 下一代…) and a one-word label on the arrow between them (e.g. 解耦);
- bar comparisons are horizontal and paired: hollow outline vs solid black vs teal fill, value + unit at the right end, grouped ①②③ with a source node.

### Hand-drawn linework (required house style)

Every line that belongs to a figure, frame, rule, or table reads as hand-drawn — not as a default vector diagram:

- **SVG geometry**: replace every `<rect>` stroke with a jittered path (quadratic segments, 1–3 px bows) whose four sides overshoot the corners; turn straight arrow paths into gentle curves and use open V arrowheads. Keep fills flat and crisp; never distort text.
- **HTML borders and rules**: keep the layout width but make the original border transparent; draw a same-width line on a `::before` / `::after` overlay and pass it through an SVG turbulence + displacement filter. Use separate filters for thin horizontal lines, thin vertical lines, and box frames so the filter region never clips the wobble.
- **Which elements**: diagram boxes/arrows/bars, table rules, running-head and self-check rules, TOC and list rules, callout-box frames, stat-grid lines, and illustration frames. Text, marker highlights, and flat colour fills stay clean.
- **Do not** run a global filter over a text container: it corrupts glyphs and the PDF text layer. The filter goes only on shape geometry or a border-only pseudo-element.

Minimal filter set (object-bounding-box regions; `baseFrequency` ~0.03–0.04, `scale` 2.6–3.0):

```html
<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
  <filter id="inkline" x="-5%" y="-800%" width="110%" height="1700%">
    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="inkbox" x="-3%" y="-10%" width="106%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="2" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="3.0" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
</defs></svg>
```

Example: `.runhead{border-bottom-color:transparent} .runhead::after{content:"";position:absolute;left:0;right:0;bottom:-1px;border-bottom:1px solid var(--hair);filter:url(#inkline);pointer-events:none}` (the parent needs `position:relative`). Keep the original border width and transparent colour so pagination does not shift.

### Figure and table captions

Captions state the takeaway, not the labels. `图 3.1 同一个长任务横跨五步调用，仅两步需要 Linux…` is correct; `图 3.1 架构图` is not. Every figure and table is numbered with its section prefix (`图 0.1`, `图 1.1`, `表 5.1`) and every body reference uses that number.

## 8. Implementation architecture

Recommended project layout:

```text
qingke-editorial/
├── SKILL.md
├── README.md
├── package.json
├── content/
│   └── article.json
├── assets/
│   ├── fonts/
│   ├── images/
│   ├── logos/
│   └── illustrations/
├── src/
│   ├── templates/
│   │   ├── cover.html
│   │   ├── interior.html
│   │   └── closing.html
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── typography.css
│   │   ├── layout.css
│   │   └── print.css
│   ├── diagrams/
│   └── render/
│       └── render.mjs
└── dist/
    ├── editorial.html
    ├── editorial.pdf
    └── pages/
```

Use a small, understandable stack:

- Node.js;
- a static HTML template system or direct HTML generation;
- CSS;
- inline or external SVG;
- Playwright for browser rendering;
- Paged.js when sophisticated page fragmentation is needed.

Avoid introducing a heavy frontend framework unless the user explicitly needs an interactive editor.

## 9. Page layout and pagination

### 9.1 Print CSS

Use physical page dimensions and explicit print rules.

```css
@page {
  size: A4 portrait;
  margin: 15mm 16mm 15mm 16mm;
}

@media print {
  html, body {
    background: #fff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .page {
    break-after: page;
    page-break-after: always;
  }

  .keep-together,
  figure,
  table,
  .callout {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  h1, h2, h3 {
    break-after: avoid;
    page-break-after: avoid;
  }
}
```

For fixed-page designs, create explicit `.page` containers sized to A4 content dimensions. For flowing editorial text, use Paged.js or browser print pagination and validate every page.

### 9.2 Page overflow

Never solve overflow by blindly shrinking all text.

Instead:

- identify the overflowing block;
- shorten or relocate content without changing meaning;
- rebalance columns;
- adjust spacing modestly;
- split the section across pages if necessary;
- only then make small typography adjustments.

Do not allow:

- clipped text;
- orphan headings;
- isolated one-line paragraphs;
- captions detached from figures;
- images covering text;
- footer collisions;
- unexpected blank pages.

## 10. Rendering and export

Use Playwright to:

- open the generated HTML in Chromium;
- wait for fonts and images to load;
- capture a full-page screenshot for inspection;
- export a PDF with print backgrounds enabled;
- export individual page images at high resolution.

Example rendering script:

```js
import { chromium } from "playwright";
import path from "node:path";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1240, height: 1754 },
  deviceScaleFactor: 2
});

await page.goto("file://" + path.resolve("dist/editorial.html"), {
  waitUntil: "networkidle"
});

await page.evaluate(async () => {
  await document.fonts.ready;
  const images = [...document.images];
  await Promise.all(images.map(img => {
    if (img.complete) return Promise.resolve();
    return new Promise(resolve => {
      img.onload = resolve;
      img.onerror = resolve;
    });
  }));
});

await page.pdf({
  path: "dist/editorial.pdf",
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true
});

await browser.close();
```

For per-page PNG export, render explicit `.page` elements individually. Do not assume a full-page screenshot corresponds to one physical PDF page.

## 11. Quality assurance checklist

Before delivery, verify:

### Content

- Title, author, source URL, and date are correct.
- All technical terms, numbers, equations, and model names match the source.
- No unsupported claims or invented references.
- Captions and diagrams accurately reflect the text.
- Important caveats and limitations are preserved.

### Layout

- No text clipping or overlap.
- No accidental blank pages.
- No orphan headings or detached captions.
- Columns align and reading order is clear.
- Page numbers and running headers are consistent.
- Images are sharp and correctly cropped.
- Every content page carries: running head + page mark, margin column, bottom self-check line, footer handle.
- Page marks run 1/N … N/N and match the real page count.
- Figures and tables are numbered with their section prefix and referenced by that number in the body.
- The margin column contains provenance / caveats / tangents, not a restatement of the main column.

### Visual

- White background remains clean.
- Teal highlights are selective.
- Typography hierarchy is consistent.
- Diagrams are legible at actual reading size.
- Source images were checked; only images that add information beyond the hand-drawn figures are inserted, with numbered captions and credits.
- Every figure frame, arrow, chart bar, table rule, and ink rule reads as hand-drawn; text and flat fills stay crisp.
- Decorative elements do not compete with content.
- All pages look like one coherent publication.
- Exactly one mascot element per page (top-right or margin column, dashed arrow); it is one of the official Qingke assets (`assets/qingke-*.{png,jpg}`), not a redrawn character; no text inside the drawing.
- Accent budget respected: ≤3 markers, ≤2 teal elements per diagram, ≤1 teal table row per page.
- Elements are flat: square corners, hairlines, no drop shadows, no gradients, no rounded cards.

### Export

- PDF opens and has the expected page count.
- PNGs match the PDF pages.
- Fonts are embedded or reliably available.
- Links work where applicable.
- HTML remains editable and assets are included.

## 12. Output contract

Unless the user asks otherwise, deliver:

- `editorial.pdf` — print-ready PDF;
- `pages/` — one high-resolution PNG per page;
- `editorial.html` — editable HTML version;
- `source/` or project folder — content data, CSS, SVG, and assets needed to reproduce the output.

Also provide a short note describing:

- page count and dimensions;
- export formats;
- any content that was omitted or condensed;
- any unavailable fonts or assets;
- source images considered, inserted, or skipped as duplicates of hand-drawn figures;
- any assumptions made.

Do not claim that an artifact is editable if only a flattened image was produced.

## 13. Agent operating procedure

Follow this sequence for every task:

1. **Inspect source** — read the complete supplied content and identify assets; download and inspect every embedded source image (see §5.4).
2. **Create content map** — title, thesis, sections, evidence, diagrams, references.
3. **Plan pages** — allocate content and visual elements before coding.
4. **Tear down the reference** (when an image or link is supplied) — before drawing anything, write down: page ratio and size, margin and column widths, type scale (title / body / caption / marginalia), colour roles, recurring components (running head, margin notes, self-check line, footer), diagram conventions, mascot placement, and the page count. Encode these as tokens and components; do not copy the reference's specific wording, logo, or character artwork.
5. **Choose visual direction** — default to Qingke editorial unless user requests another style.
6. **Build HTML/CSS** — use reusable components and design tokens.
7. **Draw diagrams** — create source-grounded SVG diagrams and insert source images only where they add information beyond the hand-drawn figure.
8. **Render** — export PDF and page PNGs.
9. **Inspect** — visually inspect every page, not only the cover.
10. **Revise** — fix content, typography, pagination, and visual defects.
11. **Deliver** — include editable source and final exports.

If the user provides a visual reference, treat it as a reference for layout, hierarchy, and visual language—not as permission to copy proprietary logos, characters, or distinctive artwork. Recreate the general design principles with original assets.

## 14. Reusable component examples

### Highlighted heading

```html
<h1>下一代<span class="marker">存算分离</span><br>
  Agent Sandbox Infra
</h1>
```

### Technical callout

```html
<aside class="technical-note">
  <span class="eyebrow">KEY INSIGHT</span>
  <p>把 File System 归还给常驻 State，让 Operating System 回归开放 Compute。</p>
</aside>
```

### Figure

```html
<figure class="figure">
  <div class="figure__art">
    <!-- Source-grounded SVG diagram -->
  </div>
  <figcaption>
    <b>图 1.</b> 用一句话说明图表揭示的关键关系。
  </figcaption>
</figure>
```

### Design tokens

```css
:root {
  --paper: #fff;
  --ink: #171717;
  --muted: #686868;
  --line: #bcbcbc;
  --marker: #8fdcd4;
  --soft: #f5f5f1;
  --serif-cn: "Noto Serif CJK SC", "Songti SC", serif;
  --serif-en: Georgia, "Times New Roman", serif;
  --sans: Arial, sans-serif;
  --mono: "JetBrains Mono", monospace;
}
```

### Running head and page mark

```html
<header class="runhead">
  <span class="runhead__title">存算分离：下一代 Agent Sandbox Infra</span>
  <span class="runhead__page">2 / 8</span>
</header>
```

```css
.runhead{display:flex;justify-content:space-between;font:10px/1 var(--sans);
  color:var(--muted);letter-spacing:.04em;padding-bottom:8px;border-bottom:.5px solid var(--line)}
```

### Drop cap

```html
<p class="lede"><span class="dropcap">先</span>直接说我现阶段最核心的想法…</p>
```

```css
.dropcap{float:left;font-size:3.3em;line-height:.86;padding:.06em .12em 0 0;font-weight:700}
```

### Inline code chip and margin note

```html
<code class="chip">sandbox.files.read()</code>
<aside class="margin-note"><b>Modal 实测出处。</b>出自 Modal 博客 …</aside>
```

```css
.chip{font:11px/1.4 var(--mono);background:var(--soft);padding:1px 4px;border-radius:2px}
.margin-note{font-size:10.5px;line-height:1.6;color:#333}
.margin-note b{font-weight:700}
```

### Highlighted comparison table

```html
<table class="cmp">
  <caption>表 2.1 四类 Agent Sandbox 架构路线的核心取舍</caption>
  <thead><tr><th>架构路线</th><th>弹性与解耦核心手段</th><th>最适合的场景</th><th>主要顾虑</th></tr></thead>
  <tbody>
    <tr><td>传统常驻 Sandbox</td><td>一任务一 VM/容器</td><td>早期快速落地</td><td>空转偏高</td></tr>
    <tr class="is-pick"><td>双态 Workspace + 按需 microVM</td><td>State 独立常驻</td><td>通用多模态</td><td>底座存储工程难度高</td></tr>
  </tbody>
</table>
```

```css
.cmp{width:100%;border-collapse:collapse;font-size:11px}
.cmp caption{text-align:left;font-weight:700;padding-bottom:6px}
.cmp th,.cmp td{padding:7px 8px;border-bottom:.5px solid var(--line);text-align:left;vertical-align:top}
.cmp thead th{border-top:1.5px solid var(--ink);font-weight:700}
.cmp tr.is-pick{background:var(--marker)}
```

### Self-check line (bottom of every content page)

```html
<footer class="check"><b>架构自检</b><span>拉一周线上 Agent 会话日志，拆出「模型思考 + 等人确认 + 纯文件读写」的占比…</span></footer>
```

```css
.check{display:flex;gap:24px;border-top:.5px solid var(--line);padding-top:10px;font-size:10.5px;line-height:1.6}
.check b{flex:0 0 88px;color:var(--muted);letter-spacing:.28em}
```

### Paired comparison bars

```html
<figure class="bars">
  <figcaption>① Cloudflare Computer · 完整 npm install（854 包 / 36,675 文件）</figcaption>
  <div class="bar"><span class="bar__label">容器内 FUSE 挂载</span><i style="width:100%"></i><span class="bar__val">124.7 s</span></div>
  <div class="bar"><span class="bar__label">容器本地 ext4 磁盘</span><i class="is-solid" style="width:51%"></i><span class="bar__val">63.9 s</span></div>
</figure>
```

```css
.bars figcaption{font-size:11px;margin-bottom:6px}
.bar{display:grid;grid-template-columns:150px 1fr auto;gap:8px;align-items:center;font-size:10.5px;margin:3px 0}
.bar i{height:10px;border:1px solid var(--ink);background:#fff;display:block}
.bar i.is-solid{background:var(--ink)}
.bar i.is-pick{background:var(--marker)}
```

### Cover title with marker phrase

```html
<h1 class="cover-title">下一代<span class="marker">存算分离</span><br>Agent Sandbox Infra</h1>
```

The cover also carries: author / handle / organization line, the document type + year at right (e.g. 系统架构手记 · 2026), a two-panel before/after comparison, the caption of that comparison, a drop-cap lede in the left column, and the numbered contents list in the right column.

## 15. Final instruction

The goal is not to make every page look like an AI-generated poster. The goal is to produce a coherent, readable, technically faithful editorial publication that feels designed by an experienced science editor and typesetter.

When in doubt:

- preserve the source;
- simplify the visual;
- improve hierarchy;
- make diagrams clearer;
- keep the page white;
- use the teal accent sparingly;
- make every output reproducible.

## 16. Pitfalls seen against the reference

- **Mascot too large or centred.** It belongs at ~8–10% of page width, top-right, with a dashed arrow; never beside the title and never overlapping text.
- **Sidebar repeating the main text.** The margin column earns its space with sources, numbers, caveats and tangents. If it restates the body, delete it.
- **Caption without a takeaway.** `图 3.1 架构图` is not a caption. State what the reader should conclude.
- **Accent flooding.** Teal marks the claim, the chosen option, the focal node. Body text stays ink; if a paragraph needs emphasis, rewrite it.
- **Image dumping or duplicate figures.** A screenshot of a diagram that is already redrawn as a hand-drawn figure is not a supplement. Insert the source image only when it carries information the redraw does not (photo, UI screenshot, paper figure with data, portrait); otherwise keep the hand-drawn version and cite the source.
- **Vector-perfect frames.** Perfectly straight rectangle borders and geometric triangle arrowheads make a diagram look like a default chart. Redraw them as hand-drawn paths, or the page breaks the field-note illusion.
- **Cards, shadows, rounded corners, gradients.** The reference is flat: square corners, hairlines, dashed boxes, white paper. These effects read as "template" and break the field-note feel.
- **Missing bottom self-check.** It is the device that turns a page from a slide into a field note: one actionable question derived from that page's argument.
- **Running head / page mark inconsistency.** Same position, same size, same rule weight on every page; page marks must equal the real count.
- **Dropping the numbering.** Sections 1–7, figures 图 X.Y, tables 表 X.Y. Numbering is what lets the lede and sidebar cite the body.
- **Mixing English display type with Chinese body at the same weight.** Latin display stays serif; Latin inside Chinese body stays serif too, code tokens only in mono.
