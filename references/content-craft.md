# Content Craft

Read this before outlining, compressing, highlighting, or writing margin notes. The page skeleton is in `design-system.md`; rendering and automated checks are in `rendering-and-qa.md`.

## Contents

1. Let the source choose the structure
2. Source extraction and fidelity
3. Editorial compression
4. Highlights are the factual spine
5. Margin notes: five kinds of hard information
6. The closing check line
7. Source images
8. Content QA
9. English output (when requested)

## 1. Let the source choose the structure

**Page count follows information density.** There is no target number to hit. A 3:4 carousel usually lands at 6–10 pages and an A4 booklet at 8–12; content that genuinely needs more may go up to 18 pages in one artifact. Beyond that, split into a series instead of padding. If a page can be removed without losing an argument, evidence, distinction, or useful map, remove it. Never add a page of restatement just to reach a round number.

**Preserve the source title by default.** Use the author's title, or a clearly recognizable shortened core phrase of it, as the cover's main title. Do not replace it with a clickbait headline or attach an unrequested slogan-like subtitle. A series may follow its established naming convention, but should keep the source's identifying words. If a different title is materially better, propose it before switching; if you shorten it, say so in the delivery note.

**Cover metadata earns its place.** A subtitle, date, author/source line, contents, or one metric strip is useful when it helps the reader enter the document. Do not add self-referential furniture such as "how to read this", "N-page micro-textbook", or badges about the format. Label a guide simply, and omit it when the page is already self-explanatory.

**One load-bearing idea per page.** Give every page a job and a centre of gravity; remove secondary themes that weaken it. But do not force every page into the same module sequence. Depending on what the idea needs, a page can be:

- a short lede + one large mechanism diagram + margin evidence;
- two substantial paragraphs + a compact comparison table;
- a full-width timeline + a two-column explanation below;
- a worked example + a decision rule + a short check;
- a quotation + context + a counterexample.

Keep the recurring page furniture consistent (running head, page mark, margins, footer, closing check). Let the middle modules follow the argument.

**Genre patterns (starting points, not templates):**

- an explainer paper: claim → mechanism → evidence → scope/limits;
- a technical postmortem: context → failure point → diagnosis → fix → transferable rule;
- an interview: through-line → key turns in the speaker's own sequence → implications;
- a survey or method guide: problem → taxonomy → selection criteria → open questions.

The cover is the entry point, not a second article. A contents list is justified only when the reader needs a map; a short narrative piece can open directly with its central diagram and thesis.

## 2. Source extraction and fidelity

Extract and preserve:

- title and subtitle;
- author, affiliation, date, source URL, original publication date if different;
- abstract / TL;DR;
- section hierarchy;
- key claims and the reasoning that supports them;
- equations and symbols;
- tables, metrics, datasets, model names, and versions;
- figure captions and source references;
- every embedded image: URL, caption/alt text, dimensions, and the paragraph it supports;
- limitations, scope conditions, and caveats;
- references and external links.

Identify the difference between a source claim, the author's opinion, and your editorial inference. Label the last one. Never invent an experiment, number, citation, author affiliation, quote, or technical detail.

Keep a structured content file (JSON or YAML) separate from the HTML template:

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

Before drawing, list the handful of claims, distinctions, and pieces of evidence that must survive. After drafting, check each one off. If two pages say the same thing, delete one or merge them.

## 3. Editorial compression

When the source is too long:

- preserve the main argument and every technical distinction that changes the conclusion;
- retain important quantitative results, units, and qualifiers;
- shorten repeated explanations, not the only explanation of a term;
- turn a list into a table only when the relationships stay unambiguous;
- move secondary detail into margin notes;
- never remove a caveat that changes the meaning of a claim;
- do not turn a hedged finding into a confident recommendation.

Record every material omission in the delivery note. If you use quotation marks, copy the source wording exactly and keep the quotation short. Paraphrase outside quotation marks.

## 4. Highlights are the factual spine

The teal marker is not a decoration and not a place to park a stirring sentence. It marks the **hard-information spine** of the publication. If a reader looked only at the highlighted text, in page order, they should come away with the claims, distinctions, and numbers that carry the piece—without rhetorical filler or repetition.

Rules:

- mark complete semantic units: a full claim, definition, or conclusion. Do not clip off a fragment that no longer stands on its own;
- where a heading is already a complete claim, mark the heading instead of repeating the claim below it;
- a page should normally carry one primary highlighted claim; the full page budget is ≤3 markers;
- reserve the accent for: the pivotal claim, the chosen/recommended option, the focal node in a diagram, the recommended table row, or the "after" state in a comparison;
- do not highlight a whole paragraph, a purely rhetorical phrase, or a second near-identical sentence;
- in a table, highlight the whole row rather than scattered cells; in a diagram, use at most one or two focal elements;
- keep marker text readable: full line height, no clipped descenders, and no marker behind text that is itself set in teal.

The exact marker CSS is in `design-system.md`.

## 5. Margin notes: five kinds of hard information

Split the material deliberately. The continuous argument belongs in the main column. Evidence, context, and qualifications that would interrupt that argument go into the right margin. The two columns must not restate each other:

- if the main column already explains a number, the margin does not repeat it in different words;
- if the margin carries a detailed experiment, issue thread, or counterexample, the main column keeps only the line needed for its argument.

**Only these five kinds of margin content are worth keeping:**

1. **First-hand context / behind the scenes** — a concrete person, day, action, prototype, or field episode that grounds the claim.
2. **Terminology or mechanism** — only when an unexplained term in the main column would stop the reader.
3. **Evidence, counterexamples, and exact figures** — with a paper, issue, post, benchmark, or source attribution.
4. **Decision criteria or next actions** — conditions and steps a reader can use tomorrow.
5. **Practitioner or community viewpoints** — a first-hand opposing view, reader correction, or comment-section distinction that the main text cannot absorb.

Delete notes that are applause, empty interpretation, a summary of the left column, or a restatement of the page title.

**Lead with the concrete fact, not a category label.** Write `E2B 的 5 分钟唤醒税。在 auto-resume 里……`, not `机制细节：E2B 的 5 分钟唤醒税。` Generic report-style prefixes such as 术语 / 来源 / 说明 / 机制细节 are filler. A bold lead-in should name the actual evidence or idea.

**Place notes at the height they support.** The margin is a parallel reading track, not a footnote pile at the top of the page. The closing heights of the two columns will rarely be identical; judge visual balance, not a fixed pixel difference.

## 6. The closing check line

Every content page ends with the house self-check line: one specific, actionable question derived from that page's argument. It is what turns a slide into a field note.

- vary the label with the genre when useful (`本页自检`, `带走一问`, `下一步`, `试一试`), but keep it concrete and tied to the page;
- make the reader do something with the page's idea — check a system, count a quantity, compare two cases, identify a condition;
- do not use a generic "读完你有什么收获" or repeat the page title as a question;
- do not use it for self-referential meta-commentary about the publication.

The markup is `.check` (see `design-system.md`). It is required on content pages, optional on the cover, and replaced or supplemented by the closing module on the final page.

## 7. Source images

Scan the source (article HTML, PDF, Markdown package) for embedded images before designing. For each, record the URL, caption/alt text, dimensions, and the paragraph it belongs to. Download and inspect each image. Never infer its content from its filename.

This house style redraws conceptual diagrams as hand-drawn SVG. Choose **one** representation per idea:

- **The hand-drawn figure already covers it** → keep the hand-drawn figure and cite the source; do not insert the raster image. Showing the same idea in two visual languages is the default failure.
- **The image adds information the redraw does not carry** — a photograph, UI screenshot, paper figure with data or an experimental setup, an author portrait, a product image — → insert it where the text cites it, with a numbered caption and a source credit.
- **No hand-drawn equivalent exists** → use the image as-is inside the house frame if it is legible; if it is low-resolution or cluttered, redraw its logic and cite the source.
- **Never** insert an image just to fill white space or decorate a page.

Placement:

- put the image next to the claim it supports, never in an unrelated margin;
- full main-column width, or at most half width for a portrait/logo, aligned to the main column's left edge;
- caption below, stating the takeaway and credit (`原图：<source URL>`); number it `图 X.Y` with the section prefix and cite that number in the body;
- keep the native aspect ratio; crop only irrelevant outer margins; never stretch, recolour, or restyle the image. Its frame/border follows the hand-drawn house rule;
- if the page is full, add a page or replace lower-value content and renumber the page marks. Do not shrink an image below legibility.

Record in `content.json` or the delivery note which source images were considered, which were inserted, and which were skipped as duplicates.

## 8. Content QA

Before delivery, verify:

- title, author, source URL, date, and original publication date are correct;
- technical terms, numbers, units, equations, and model names match the source;
- conclusion strength matches the source: no invented results, no dropped caveats;
- editorial diagrams and tables that synthesize the source are labeled as editorial interpretation;
- figure/table numbers are unique, resolve, and are referenced in the body;
- captions state a takeaway, not "架构图";
- every content page has one central idea and does not repeat a neighbour;
- margin notes add information and do not restate the main column;
- the closing check lines are specific and actionable;
- every source image was inspected; the inserted/skip decision is recorded;
- material omissions, rewritten titles, and unavailable assets are disclosed.

## 9. English output (when requested)

If the user asks for English, rewrite natively rather than translating sentence by sentence. Verify official names, product spellings, and any quoted motto against a primary source. Keep hyphens, spacing, and punctuation idiomatic, and check that table cells and narrow columns do not end with a lone word. Do not mix in Chinese source titles unless the source's identity requires it.

---

Craft principles in this file draw on ideas from the MIT-licensed [`howoneai/textbook-cards`](https://github.com/howoneai/textbook-cards) skill, adapted to the Qingke house style, character assets, and editorial format.
