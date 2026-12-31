# Diagrams, Sketches, and Captions

Read this before choosing a visual form, drawing an SVG, or styling a table. The goal is a diagram that carries the mechanism and linework that looks drawn by hand without sacrificing technical precision.

## Contents

1. Diagram selection
2. Mechanism-to-carrier guide
3. The cover-the-text test
4. Diagram rules
5. Sketch-style technical boxes
6. Hand-drawn linework
7. Captions and numbering
8. Before you draw: checklist

## 1. Diagram selection

Use SVG for diagrams whenever possible. Keep labels as real text, not embedded raster text. If the source carries images, apply the source-image rule in `content-craft.md` first: redraw ideas already covered by a hand-drawn figure; insert only images that add information it does not carry.

Supported diagram types:

- architecture blocks and data flow;
- before/after comparisons;
- timelines and process flows;
- system boundaries and component relationships;
- mathematical / conceptual curves;
- evaluation tables and metric comparisons;
- causal or dependency graphs.

Never invent numerical axes, data points, percentages, or baselines. If a curve is schematic, label it as `示意` and say so in the caption.

## 2. Mechanism-to-carrier guide

Pick the visual form that matches the argument, not the form you used last time. Cover the page's words: could a reader still see what mechanism the page is about?

| What the page is arguing | Strong carrier | Weak default to avoid |
| --- | --- | --- |
| Two paths diverge as time or scale increases | a fork / scissors curve with the gap marked | two parallel text boxes labelled "old vs new" |
| One surface hides two mutually exclusive tracks | a dual-track diagram with a shared boundary and a dashed separation | two nested circles with labels |
| Multiple inputs converge, or a component moves position | left-to-right topology or migration diagram | a bullet list of features |
| Two structural effects reinforce each other | paired mechanism diagram (e.g. two curves or a loop) | one crowded table containing everything |
| A sequence with turning points or a deadline | timeline / milestone strip with real dates or stages | a generic 1-2-3 vertical list |
| Share, loss, or magnitude comparison | proportional bar pair, stacked shape, or linked-node diagram | decorative icons with no scale |
| A classification or decision | small decision tree or two-axis map | a large table of prose |
| Trade-off between two dimensions | scatter/quadrant, but only with real positions or an explicit "schematic" label | unlabeled gradients |

You do not need a new carrier for every page. Reuse a carrier when it genuinely serves the argument, but vary page modules so the publication does not read like a filled-in template.

## 3. The cover-the-text test

Before finishing a figure, cover its labels (or imagine them removed). Can a reader still see what the page is arguing? If the image reduces to a pile of boxes with arrows, it does not yet encode the mechanism. Rework it.

A second test: read only the figure captions in order. Do they carry the evidence and conclusions without repeating one another?

## 4. Diagram rules

- Use the source's actual terminology.
- Show direction with arrows only when direction is meaningful.
- Distinguish observed facts from hypotheses or editorial synthesis.
- Use line styles and labels consistently: dashed = old / rejected / uncertain / external; solid = chosen / observed; teal = one or two focal elements.
- Add a caption that states the takeaway, not the objects.
- Keep diagrams readable at final export size.
- Never invent numerical axes or data points.
- Keep line art hand-drawn and structurally clean:
  - 1–1.25 px rules (a 1.2–1.6 px stroke can also work for small boxes);
  - black / grey strokes;
  - teal for one or two focal nodes;
  - dashed borders for optional, external, or uncertain boundaries;
  - restrained fills.
- If a diagram is too complex for one page, split it into stages or use a table.

## 5. Sketch-style technical boxes

The diagrams read as hand-drawn but are rigidly structured:

- stroke 1.2–1.6 px, ink `#171717`; hand-drawn wobble is required: 1–3 px bows, corners overshoot by 1–3 px, square corners, never rounded;
- dashed boxes (`stroke-dasharray: 5 4`) = the old / rejected / uncertain side; solid boxes = the chosen side;
- exactly one or two elements per diagram filled `#8FDCD4` — the focal node or recommended option;
- arrows straight or elbow with a gentle curve, open V arrowheads (6–8 px); reserve dashed curved arrows for mascot callouts;
- in-box text 12–14 px: bold title line + lighter supporting line, max two lines per box;
- step labels use circled numerals ①②③ above or at the top-left of the box;
- side-by-side comparisons carry short headers (e.g. 传统模式… / 下一代…) and a one-word label on the arrow between them (e.g. 解耦);
- bar comparisons are horizontal and paired: hollow outline vs solid black vs teal fill, value + unit at the right end, grouped ①②③ with a source node.

Keep flat fills crisp. Never apply the hand-drawn filter to text or to a whole figure container.

## 6. Hand-drawn linework

Every line that belongs to a figure, frame, rule, or table reads as hand-drawn — not as a default vector diagram.

### SVG geometry

- Replace every stroked `<rect>` with a jittered path (quadratic/cubic segments, 1–3 px bows) whose four sides overshoot the corners. Keep fills flat and crisp; never distort text.
- Turn straight arrow paths into gentle curves and use open V arrowheads.
- Use quick, open arrow markers:

```html
<marker id="ar1" viewBox="0 0 10 10" refX="9" refY="5"
        markerWidth="6" markerHeight="6" orient="auto-start-reverse">
  <path d="M1 1.2 L9.2 5 L1 8.8" fill="none" stroke="#171717" stroke-width="1.25"/>
</marker>
```

Example path direction: start with the exact geometry, then move each segment's midpoints and corners by deterministic small offsets. Reuse one seed for a diagram so re-renders stay stable.

### HTML borders and rules

- Keep the layout width but make the original border transparent; draw the same width on a `::before` / `::after` overlay and pass it through an SVG turbulence + displacement filter.
- Use separate filters for thin horizontal lines, thin vertical lines, and box frames so the filter region never clips the wobble.
- The parent needs `position: relative`; the pseudo-element needs `pointer-events: none`.
- Use the filter only on shape geometry or a border-only pseudo-element. Do not run a global filter over a text container: it corrupts glyphs and the PDF text layer.

Minimal deterministic filter set:

```html
<svg class="ink-defs" width="0" height="0" aria-hidden="true" style="position:absolute;left:0;top:0"><defs>
  <filter id="inkline" x="-5%" y="-800%" width="110%" height="1700%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="5" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="inkbox" x="-3%" y="-10%" width="106%" height="120%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="2" seed="8" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="3.0" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="inkv" x="-800%" y="-5%" width="1700%" height="110%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="2" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
</defs></svg>
```

Example usage:

```css
.runhead{border-bottom-color:transparent}
.runhead::after{content:"";position:absolute;left:0;right:0;bottom:-1px;
  border-bottom:1px solid var(--hair);filter:url(#inkline);pointer-events:none}
```

For boxes, keep the original border width and transparent colour so pagination does not shift:

```css
.prim{position:relative;border-color:transparent}
.prim::after{content:"";position:absolute;inset:-1.4px;
  border:1.4px solid var(--ink);filter:url(#inkbox);pointer-events:none}
```

Which elements: diagram boxes/arrows/bars, table rules, running-head and self-check rules, TOC and list rules, callout-box frames, stat-grid lines, and illustration frames. Text, marker highlights, and flat colour fills stay clean.

If you cannot hand-draw a complex chart through filters, build clean SVG geometry and then replace its stroked rectangles and straight arrow shafts with jittered paths. The HTML/QA script also checks that SVG text stays inside the SVG box; too much displacement near a label can trigger a real clip.

## 7. Captions and numbering

- Figure captions go below; table captions go above.
- A caption states the takeaway, not a label. `图 3.1 同一个长任务横跨五步调用，仅两步需要 Linux…` is correct; `图 3.1 架构图` is not.
- Every content figure and table is numbered with its section prefix (`图 0.1`, `图 1.1`, `表 5.1`), and every body reference uses that number. Character illustrations and mascot guides are page furniture; they use a descriptive caption but not a figure number.
- A caption may state that a chart is a schematic or an editorial synthesis (`示意，不是实测`). Keep that qualifier visible.
- If the figure is a redraw of a source figure, cite the source in the caption or the page note; never present it as original data.
- Source images inserted rather than redrawn use the caption/credit rule in `content-craft.md`.

## 8. Before you draw: checklist

- Does the diagram encode the page's actual mechanism?
- Are the terms and numbers the source's?
- Are arrows meaningful, and are line styles consistent?
- Is the direction of "old vs new" or "chosen vs rejected" unambiguous?
- Is any focal accent within the budget (one or two elements)?
- Is every label real text, legible at export size, and inside its container?
- Does the caption state a conclusion and cite the number?
- Is the diagram described as schematic where it is not measured data?
- Were source images checked and, where duplicated by this redraw, left out?
