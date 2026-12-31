# Design System

Read this before writing HTML/CSS. It defines the Qingke visual identity: white paper, ink serif, teal accent, hand-drawn linework, asymmetric two-column pages, and the official character assets. Do not substitute the palette, page furniture, or illustration system of another editorial skill.

## Contents

1. Canvas and output sizes
2. Color
3. Typography
4. Highlight CSS
5. Qingke characters
6. Page composition and anatomy
7. Required DOM hooks
8. Design tokens
9. Flatness and restraint

## 1. Canvas and output sizes

Choose one size per artifact; every `.page` must match it.

| Output | CSS canvas | Image / PDF | Typical length | Use |
| --- | --- | --- | --- | --- |
| 3:4 carousel | 1200 × 1600 px | PNG 1800 × 2400 at 1.5×; borderless PDF | 6–10 pages, up to 18 | X, 小红书, 公众号 multi-image posts |
| Portrait booklet | 1240 × 1754 px (A4 ratio) | PDF + per-page PNG | 8–12 pages, up to 18 | articles, research briefs, longer editions |
| Single cover | 3:4 or 16:9 | PNG | 1 page | standalone cover |

- The 3:4 carousel is the default for article-to-social work.
- A portrait booklet uses the same design system as the carousel, only taller; keep the same token family and skeleton.
- The CSS canvas is the design unit. The bundled renderer exports a PDF page box equal to the `.page` dimensions at 96 dpi and injects its own print rules, so the PDF is not resized by a conflicting source `@page`. Keep all visible content inside `.page`. If you need a different physical print size, choose the canvas accordingly or add a prepress step; do not mix page sizes inside one artifact.
- Export PNG at 1.5× by default. Increase only when the source can really carry the resolution; the official mascot is 150 px.
- For a fixed-page edition use explicit `.page` containers. For a flowing editorial document use Paged.js or browser pagination and check every resulting page; the automated script in this skill expects `.page` containers.
- A standalone cover is exactly one `.page.cover`; it may omit the running head, footer, page mark, and self-check. The QA script waives the footer/page-mark checks in that case. Multi-page covers still need the normal page furniture.

## 2. Color

Use:

- white `#FFFFFF` as the dominant background;
- near-black `#171717` for text and linework;
- neutral greys for rules, metadata, and secondary text;
- Qingke teal `#8FDCD4` for selective emphasis only.

```css
:root{
  --ink:#171717; --muted:#6b6b6b; --hair:#b9b9b9; --rule:#dcdcdc;
  --marker:#8FDCD4; --paper:#fff; --soft:#f5f5f1;
}
```

Avoid:

- gradients as a default;
- more than one saturated accent;
- large decorative color blocks;
- colored text for long passages;
- dark or tinted page backgrounds;
- mixing the reference's carrot-yellow marker with the Qingke teal. The historical reference used a yellow marker; this house uses teal and only teal.

## 3. Typography

- Use Chinese serif for editorial authority: `"Songti SC", "Noto Serif CJK SC", "STSong", serif`. Use an installed equivalent if these are missing; do not let the browser silently fall back to a different genre.
- Use Latin serif (Georgia / Times New Roman) for numerals, English display, and units.
- Use sans-serif (PingFang SC / Helvetica Neue / Arial) for labels, metadata, margin annotations where compactness matters, captions, and diagram labels.
- Use a mono face for code, identifiers, arXiv numbers, and URLs when needed.
- Keep a clear type scale. On a 1200 × 1600 page the working range is roughly: running head 13 px, section title 46–50 px, section numeral 60–66 px, body 25–27 px, lead 25–27 px, caption 17–18 px, margin notes 16–18 px, footer 12 px. A cover title may reach 96 px. Scale proportionally for other canvases.
- Keep body line length comfortable (normally ~35–65 Chinese characters per line, depending on column width).
- Use proper Chinese punctuation, spacing, and Latin acronyms; keep model names intact.
- Use `font-variant-numeric: tabular-nums` for metrics and page numbers where appropriate.
- Use `text-align: justify; text-justify: inter-ideograph` for Chinese body paragraphs only when it does not create rivers or awkward uppercase/number spacing; inspect the render.
- Avoid hyphenating Chinese or Latin inside narrow labels. In English text avoid leaving a single word at the end of a table cell.

## 4. Highlight CSS

Use a marker effect behind selected phrases, not whole paragraphs:

```css
.marker {
  background: linear-gradient(
    transparent 10%,
    #8FDCD4 10%,
    #8FDCD4 90%,
    transparent 90%
  );
  padding: 0 .1em;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
```

Marker rules:

- read `content-craft.md` for what to mark. The accent is a semantic role, not decoration;
- budget: ≤3 markers per page, ≤2 accent elements per diagram, ≤1 accent table row;
- keep text in the marker readable: full line height, no clipped descenders, no marker behind teal text;
- do not apply a global SVG filter or text-shadow to a text container just to add texture; the house hand-drawn effect belongs on line geometry.

## 5. Qingke characters

The official Qingke illustration characters are the community's own assets. They are drawn in the style of an AI-avatar mascot: **青稞研究员** (dark green long hair, a barley-leaf hairclip, green-and-cream hoodie) plus **青稞团子** (a round cream dumpling with a sprout). Keep them as supplied: do not redraw, restyle, re-pose, or AI-regenerate them, and keep them in their original full colour. Do not desaturate, duotone, or recolour them.

Use the files in `assets/` beside this skill:

| File | Character | Size | Typical use |
| --- | --- | --- | --- |
| `assets/qingke-researcher.webp` | 青稞研究员, official portrait (transparent, full colour) | 1290 × 1219 WebP | cover / closing / section-head / footer illustration |
| `assets/qingke-girl.jpg` | 青稞研究员 at her desk with 青稞团子 | 1100 × 1095 JPG | scene cover / supporting illustration |
| `assets/qingke-illustration.jpg` | Landscape scene with researcher, dumpling, lake, and hills | 3830 × 1095 JPG | 3.5:1 band on a cover or article header |
| `assets/qingke-mascot.png` | 青稞团子, the mascot/logo | 150 × 150 PNG | margin colophon at 88–100 CSS px, beside the author line |
| `assets/qingke-mascot-scene.jpg` | The dumpling in a lakeside scene | 880 × 665 JPG | supporting illustration |

Rules:

- the researcher is the main figure; the dumpling is her companion. On a brand cover use the researcher portrait (or the wide illustration); on interior pages use the dumpling in the margin;
- on interior pages, one character device per page, anchored top-right or at the top of the margin column, about 8–10% of page width, with a short dashed curved arrow pointing at the page's focal sentence;
- a cover may carry the main researcher illustration and a small mascot colophon; the closing page may carry a mascot guide. Do not repeat the same large character twice on one page;
- keep every character in full colour on covers, interior pages, and field-note pieces; never apply a grayscale or monochrome treatment. When a dark field needs a calmer image, mount the full-colour illustration on a paper-coloured card;
- keep the sprout, leaf hairpin, and the top of the head intact; never crop them;
- never place text over a character; never replace the asset with an imitated character;
- resolution is the ceiling: at 1.5× keep the 150 px logo at ≤100 CSS px; the portrait supports roughly 1200 px of display width, and the desk crop roughly 1000 px; a 3.5:1 band can run across a full page;
- if the official assets are missing, use a simple original SVG placeholder and say so.

Copy the **device** (small recurring character, top-right, dashed arrow), not another publication's artwork.

## 6. Page composition and anatomy

### Cover

- large Chinese title, optionally with a concise English subtitle;
- one highlighted phrase or keyword;
- author / organization / date and original source line;
- thin hand-drawn divider;
- a central conceptual diagram or the main researcher illustration;
- a short abstract or thesis;
- a contents list only when the page count justifies a map;
- optional metric strip when it helps the reader grasp the scale of the argument.

Do not add self-referential badges ("N 页微教材", "阅读方式"). The cover should read as the opening of the publication, not a separate poster.

A standalone single-cover export follows this composition but is the whole artifact; it may omit the running head, footer, page mark, and self-check line.

### Interior pages

- small running header with the short document title or section;
- page mark in `n / N` form;
- strong numbered section heading (use the source's numbering where it has one; otherwise number the sections of the artifact yourself so figure/table prefixes stay unambiguous);
- main text, usually with an asymmetric two-column layout;
- diagrams near the paragraph that explains them;
- consistent figure/table numbering;
- a bottom self-check line and a footer.

Measured house skeleton on a 1200 × 1600 carousel page (76 px left/right outer margin, 1048 px content box):

- **Running head**: small grey sans-serif, left = short title, right = page mark. Hairline rule below.
- **Section title**: large serif numeral + Chinese title on one line. Numeral ≈1.25× title size. Subsections follow `2.1`, `5.1`.
- **Asymmetric two-column body**: main column 720 px (60% of the page, ≈69% of the 1048 px content box); margin column 251 px (≈21% of the page, ≈24% of the content box); the remaining 77 px is the gutter. Columns are separated by whitespace, not a vertical rule. The margin carries provenance, caveats, evidence, and tangents — never a restatement.
- **Diagram / table band**: full main-column width. Figure caption below (`图 3.1 <takeaway>`); table caption above (`表 2.1 <title>`).
- **Bottom self-check line**: hairline rule, label, and one actionable question derived from this page. Required on every content page.
- **Footer**: left `青稞社区 · qingkeai.online` (the site text is a real link, `<a href="https://qingkeai.online">`), right page mark; grey and small.
- **Margins**: left/right 6.3%, top ~3.4% to the running head, bottom 2.5%.
- **Type at 1200 wide**: running head 13–14 px, section title ~46–50 px, section numeral ~60–66 px, body 25–27 px, caption ~17–18 px, margin note ~16–18 px. Line pitch ≈1.55–1.62×.
- **Colors**: ink `#171717`, teal marker `#8FDCD4`, hairline `#b9b9b9`, white paper.

These are proportions, not universal pixel constants: scale to the chosen size. The house keeps exactly one accent across the whole set.

Reusable devices: drop cap on the opening paragraph; circled numerals ①②③; inline code chips; a short dashed curved arrow from the mascot to a focal sentence; big pull-quote on a closing page.

## 7. Required DOM hooks

The bundled QA/render script and the page-rule checks rely on these class names. They are part of the house contract, not decoration:

| Hook | Meaning |
| --- | --- |
| `.page` | one fixed-size page; all must share width and height |
| `.page.cover` | cover page (used to classify edge void thresholds) |
| `.runhead` | running head; required on content pages; the **last child** must contain the `n / N` mark |
| `.foot` | footer; required except on a standalone cover; the **last child** must contain the `n / N` mark and the footer must include a real `<a href>` |
| `.check` | bottom self-check line; required on content pages |
| `.spacer` | a flex filler before the close; its measured height is the page's leftover void |
| `.main`, `.margin` | the two columns of the most recent `.cols` grid; used for optional alignment diagnostics |

Use the house page skeleton:

```html
<section class="page">
  <header class="runhead">
    <span>OOD 泛化并没有死</span><span>2 / 6</span>
  </header>

  <h2 class="h2"><span class="num">1</span>大家把数据集当成了不能动的</h2>
  <div class="lead">…</div>

  <div class="cols">
    <div class="main"><p>…</p></div>
    <aside class="margin"><div class="note"><b>…</b> …</div></aside>
  </div>

  <figure class="figure"><!-- source-grounded SVG --></figure>
  <div class="cap"><b>图 1.1</b> …</div>

  <div class="spacer"></div>
  <div class="check"><b>先补哪一步</b><span>…</span></div>
  <div class="foot">
    <span>青稞社区 · <a href="https://qingkeai.online" target="_blank" rel="noopener">qingkeai.online</a></span>
    <span>2 / 6</span>
  </div>
</section>
```

- The footer must be the last element in `.page`; its final child is the page mark checked by QA.
- Put `.spacer` before the final footer block so its flex height exposes real leftover space; do not fake it with arbitrary margins.
- `.page.cover` may omit `.runhead` and `.check`. A standalone cover (the only `.page`) may also omit `.foot` and its page mark. The final page of a multi-page artifact is treated as a closing page and may replace `.check` with a closing module.
- Do not invent a different class for the page frame or footer; adjust CSS around these hooks.
- Use real text in SVG. Do not flatten text into images or paths.

## 8. Design tokens

```css
:root {
  --paper: #fff;
  --ink: #171717;
  --muted: #6b6b6b;
  --hair: #b9b9b9;
  --line: #bcbcbc;
  --rule: #dcdcdc;
  --marker: #8fdcd4;
  --soft: #f5f5f1;
  --serif-cn: "Songti SC", "Noto Serif CJK SC", "STSong", serif;
  --serif-en: Georgia, "Times New Roman", serif;
  --sans: "PingFang SC", "Helvetica Neue", Arial, sans-serif;
  --mono: "JetBrains Mono", Menlo, monospace;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
@page { size: 1200px 1600px; margin: 0; }
.page {
  position: relative;
  width: 1200px;
  height: 1600px;
  background: #fff;
  overflow: hidden;
  padding: 54px 76px 40px;
  display: flex;
  flex-direction: column;
}
```

Keep the original border width and transparent colour when replacing a border with a hand-drawn pseudo-element; swapping border styles can shift pagination. See `diagrams-and-sketches.md` for the ink filters.

## 9. Flatness and restraint

- Square corners, hairlines, flat fills, white paper.
- No drop shadows, rounded cards, glossy gradients, frosted panes, neon glows, or "AI poster" lighting. The flat marker band is the only permitted gradient.
- No decorative element without an informational job.
- Exactly one accent. If everything is teal, nothing is.
- Text and flat fills stay crisp; only line geometry is hand-drawn.

Detailed reusable component code lives in `components.md`.
