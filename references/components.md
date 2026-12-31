# Reusable Components

Read this when building the page module markup. These examples match the house skeleton and its QA hooks. They are starting points, not a fixed page template: choose only the modules the argument needs. Hand-drawn border overlays are covered in `diagrams-and-sketches.md`.

## Contents

1. Section heading and lead
2. Highlighted heading, cover title, and cover hero
3. Two-column body and margin note
4. Figure and caption
5. Tables
6. Metric strips
7. Self-check line and footer
8. Mascot guide
9. Closing modules
10. Small devices: drop cap, code chip, comparison bars
11. Contents list, paired callouts, ordered steps

## 1. Section heading and lead

```html
<h2 class="h2"><span class="num">1</span>大家把数据集当成了不能动的</h2>
<div class="lead">2019 到 2023 年，OOD 泛化是机器学习里最火的方向之一；这两年，几乎没人再提 OOD 算法了。</div>
```

```css
h2.h2{display:flex;align-items:baseline;gap:14px;margin-top:22px;
  font-size:46px;line-height:1.24;font-weight:700;letter-spacing:0}
h2 .num{font-family:var(--serif-en);font-size:60px;line-height:1;font-weight:700}
.lead{font-size:25px;line-height:1.54;margin-top:14px}
```

## 2. Highlighted heading, cover title, and cover hero

Use a marker only for a complete claim. A heading that already states the claim can carry the marker instead of repeating it in the body.

```html
<h1>下一代<span class="marker">存算分离</span><br>Agent Sandbox Infra</h1>

<h2 class="h2"><span class="num">4</span><span class="marker">光靠继续喂数据解不开</span></h2>
```

```html
<h1>OOD 泛化<br><span class="marker">并没有死</span></h1>
<div class="sub">只是大模型终于开始重视数据了</div>
```

The cover carries the researcher illustration, an author/source line, the opening diagram, and — when useful — a numbered contents list and one metric strip. A cover hero block:

```html
<div class="cover-top"><span>青稞社区 · 精选文章</span><span>OOD 泛化 · 2026</span></div>
<div class="cover-hero">
  <div>
    <h1>OOD 泛化<br><span class="marker">并没有死</span></h1>
    <div class="sub">只是大模型终于开始重视数据了</div>
    <div class="byline">
      <span>Jiashuo Liu（刘家硕） · 2026-12-29</span>
      <span>原文 ljsthu.github.io/blog/ood-lives-on-in-data</span>
    </div>
  </div>
  <figure class="char">
    <img src="assets/qingke-researcher.webp" alt="青稞研究员">
    <figcaption>青稞研究员 · 社区插画</figcaption>
  </figure>
</div>
```

```css
.cover-top{display:flex;justify-content:space-between;font-family:var(--sans);font-size:16px;
  color:var(--muted);letter-spacing:.08em}
.cover-hero{display:grid;grid-template-columns:1fr 300px;gap:34px;margin-top:44px;align-items:start}
.cover h1{font-size:96px;line-height:1.16;font-weight:700;letter-spacing:.01em}
.cover .sub{font-size:34px;line-height:1.5;margin-top:18px;color:#222}
.byline{display:flex;justify-content:space-between;align-items:baseline;margin-top:24px;padding-top:14px;
  border-top:1.6px solid var(--ink);font-family:var(--sans);font-size:16px;color:#333}
.byline span{color:#555}
.char{margin:0}
.char img{display:block;width:300px;height:300px;object-fit:cover;border:1.2px solid var(--ink)}
.char figcaption{margin-top:8px;font-family:var(--sans);font-size:13px;color:var(--muted);
  text-align:right;letter-spacing:.04em}
```

The cover's contents list and opening paragraph use the `.cover-cols` module in section 11. A single-cover artifact omits the running head, footer, page mark, and self-check.

## 3. Two-column body and margin note

```html
<div class="cols">
  <div class="main">
    <p>作者前两年做 WhyShift，在真实表格数据的自然分布偏移上，系统测了 22 种方法和超过 86,000 组模型配置。</p>
    <p>复杂的 OOD 算法<span class="marker">很难稳定超过调得好的基线</span>，而且换一种偏移，算法排名就会大变。</p>
  </div>
  <aside class="margin">
    <div class="note"><b>风险区域。</b>WhyShift 里的 risk region 指分歧最大的数据区域；先定位，再定向补数据。</div>
    <div class="note"><b>AGENTS.md / skill。</b>作者把它们视为把团队隐性规范写成文件的载体。</div>
  </aside>
</div>
```

```css
.cols{display:grid;grid-template-columns:720px 251px;justify-content:space-between;margin-top:18px}
.main{font-size:25px;line-height:1.6}
.main p+p{margin-top:12px}
.margin{font-family:var(--sans);font-size:16px;line-height:1.55;color:#333}
.note{margin-bottom:18px}
.note b{font-weight:700}
```

- `.main` and `.margin` are the QA column hooks.
- A margin note should read as a concrete fact at its own height; avoid category prefixes like 术语 / 来源 / 说明. See `content-craft.md`.

## 4. Figure and caption

```html
<figure class="figure" style="margin-top:12px">
  <!-- hand-drawn SVG: see diagrams-and-sketches.md -->
</figure>
<div class="cap"><b>图 3.1</b> X-shift 下，源分布拟合得越好，目标分布通常也越好；Y|X-shift 会打断这条规律。</div>
```

```css
.figure{margin-top:14px}
.figure svg{display:block;width:100%;height:auto}
.cap{font-family:var(--sans);font-size:17.5px;line-height:1.45;color:#222;margin-top:8px}
.cap b{font-weight:700}
```

- The caption states the conclusion, not the objects: not `图 3.1 对比图`.
- Number figures with the section prefix and cite the number in the body.
- If an image is inserted instead of a redraw, its caption names the takeaway and adds `原图：<source URL>`. See the source-image rule in `content-craft.md`.

## 5. Tables

```html
<table class="tbl tight">
  <caption>表 4.1 两类偏移在大模型里各自对应什么。</caption>
  <thead>
    <tr><th style="width:150px">场景</th><th style="width:120px">更接近</th><th>判据</th><th style="width:290px">主要动作</th></tr>
  </thead>
  <tbody>
    <tr><td>可验证任务</td><td>X-shift</td><td>数学、编程、推理的 P(Y|X) 客观、稳定</td><td>合成更难更多样的题 + RL</td></tr>
    <tr class="is-pick"><td>真实工作流</td><td>Y|X-shift</td><td>答案随团队 / 用户变化</td><td>定向补数据 + 上下文工程</td></tr>
  </tbody>
</table>
```

```css
.tbl{width:100%;border-collapse:collapse;font-size:16.5px;line-height:1.5;margin-top:8px}
.tbl caption{caption-side:top;text-align:left;font-family:var(--sans);font-weight:700;font-size:18px;padding-bottom:9px}
.tbl th,.tbl td{border-bottom:.6px solid var(--rule);padding:10px 12px;text-align:left;vertical-align:top}
.tbl thead th{border-top:1.6px solid var(--ink);font-family:var(--sans);font-size:14px;color:#333;font-weight:700}
.tbl tr:last-child td{border-bottom:1.6px solid var(--ink)}
.tbl td:first-child{font-weight:700}
.tbl tr.is-pick{background:var(--marker)}
```

- At most one accent row per table; use `<tr class="is-pick">` with a background, or a hand-drawn border treatment.
- Make sure the table's rules pass through the ink filters, per `diagrams-and-sketches.md`.
- Check for a cell ending with an orphaned character or word.

## 6. Metric strips

```html
<div class="stats">
  <div><b>22 种</b><span>WhyShift 测评的 OOD 方法</span></div>
  <div><b>&gt; 86,000</b><span>组模型配置</span></div>
  <div><b>2 类</b><span>X-shift 与 Y|X-shift</span></div>
</div>
```

```css
.stats{display:grid;grid-template-columns:repeat(3,1fr);
  border-top:1.6px solid var(--ink);border-bottom:.6px solid var(--rule);margin-top:16px}
.stats div{padding:12px 14px 10px;border-right:.6px solid var(--rule);border-top:.6px solid var(--rule)}
.stats div:nth-child(-n+3){border-top:none}
.stats div:nth-child(3n){border-right:none}
.stats b{display:block;font-family:var(--serif-en);font-size:29px;line-height:1.12;font-weight:700}
.stats span{display:block;margin-top:4px;font-family:var(--sans);font-size:13px;color:#555;line-height:1.42}
```

Cover variant:

```css
.coverstats{display:grid;grid-template-columns:repeat(4,1fr);
  border-top:1.6px solid var(--ink);border-bottom:.6px solid var(--rule);margin-top:8px}
.coverstats div{padding:16px 14px 14px;border-right:.6px solid var(--rule)}
.coverstats div:last-child{border-right:none}
.coverstats b{display:block;font-family:var(--serif-en);font-size:44px;line-height:1;font-weight:700}
.coverstats span{display:block;margin-top:8px;font-family:var(--sans);font-size:14px;color:#555;letter-spacing:.06em}
```

If a date range does not fit the large type, keep it on one line at a smaller size (`font-size:32px;white-space:nowrap`) rather than letting it break mid-range.

## 7. Self-check line and footer

```html
<div class="spacer"></div>
<div class="check"><b>先补哪一步</b><span>挑一个你在意的业务场景，各写一个今天就能做的动作：补哪批数据、补哪个特征？</span></div>
<div class="foot">
  <span>青稞社区 · <a href="https://qingkeai.online" target="_blank" rel="noopener">qingkeai.online</a></span>
  <span>3 / 8</span>
</div>
```

```css
.spacer{flex:1}
.check{margin-top:10px;border-top:1px solid var(--hair);padding-top:12px;
  display:flex;gap:24px;font-family:var(--sans);font-size:17px;line-height:1.55;color:#222}
.check b{flex:0 0 132px;font-weight:700;letter-spacing:.18em;color:#555;font-size:16px;white-space:nowrap}
.foot{margin-top:8px;display:flex;justify-content:space-between;
  font-family:var(--sans);font-size:12px;color:var(--muted);letter-spacing:.06em}
```

- `.check` and `.foot` are QA hooks. The page mark must be the last child of `.foot`.
- The footer site text must be clickable.

## 8. Mascot guide

```html
<div class="guide">
  <svg viewBox="0 0 90 44" aria-hidden="true">
    <path d="M84 32 C58 8 26 8 6 24" fill="none" stroke="#171717" stroke-width="1.3" stroke-dasharray="4 4"/>
    <path d="M4 22 l11 -1 l-4 10 z" fill="#171717"/>
  </svg>
  <img src="assets/qingke-mascot.png" alt="青稞团子">
</div>
```

```css
.guide{position:relative;display:flex;justify-content:flex-end;margin-bottom:10px;height:80px}
.guide img{width:74px;height:74px;border-radius:50%}
.guide svg{position:absolute;right:80px;top:6px;width:74px;height:40px}
```

Use the official mascot file in full colour; do not redraw it or apply a grayscale filter. The curved dashed arrow is the house character device.

## 9. Closing modules

```html
<div class="bigquote">不是偏移消失了，<br>是算法让位给数据。</div>

<div class="links">
  <h5>原文与延伸</h5>
  <ul>
    <li><span>WhyShift</span><em><a href="https://github.com/namkoong-lab/whyshift">github.com/namkoong-lab/whyshift</a></em></li>
  </ul>
</div>

<div class="quiz">
  <h5>带走五问</h5>
  <ul>
    <li>这个系统的混合在哪里？</li>
    <li>失效集中在哪？</li>
  </ul>
</div>

<div class="sources">
  <p><b>来源</b>　作者 / 原发平台 / 日期。</p>
  <p><b>说明</b>　编辑改写范围与图表重绘说明。</p>
</div>
```

```css
.bigquote{font-size:44px;line-height:1.42;font-weight:700;margin-top:16px}
.links{margin-top:16px;border-top:1.2px solid var(--ink);padding-top:12px}
.links h5{font-family:var(--sans);font-size:14px;letter-spacing:.2em;color:#555;font-weight:700;margin-bottom:8px}
.links ul{list-style:none;column-count:2;column-gap:32px}
.links li{break-inside:avoid;font-family:var(--sans);font-size:15px;line-height:1.85;color:#222;border-bottom:.5px solid #e6e6e6}
.links a{color:inherit;text-decoration:none;border-bottom:.6px solid var(--rule)}
.sources{margin-top:14px;font-family:var(--sans);font-size:16px;line-height:1.65;color:#333}
.sources p{margin-bottom:6px}
.quiz{margin-top:14px;border:1.4px solid var(--ink);padding:14px 18px 10px}
.quiz h5{font-family:var(--sans);font-size:14px;letter-spacing:.2em;color:#555;font-weight:700;margin-bottom:6px}
.quiz ul{list-style:none}
.quiz li{font-family:var(--sans);font-size:16px;line-height:1.62;padding:5px 0 5px 24px;position:relative}
.quiz li::before{content:"□";position:absolute;left:2px}
```

- A closing page may replace `.check` with a closing module; it still needs a `.foot`.
- Long link lists belong on the closing page or in a dedicated band, not crammed into the margin.
- Source and editorial notices are mandatory when you redrew or synthesised figures.

## 10. Small devices: drop cap, code chip, comparison bars

```html
<p><span class="dropcap">先</span>直接说我现阶段最核心的想法……</p>
<code class="chip">sandbox.files.read()</code>
```

```css
.dropcap{float:left;font-size:3.35em;line-height:.86;padding:.04em .12em 0 0;font-weight:700}
.chip{font:13px/1.4 var(--mono);background:var(--soft);padding:1px 4px;border-radius:2px}
```

Paired comparison bars (number them and put the takeaway caption below, like any other figure):

```html
<figure class="figure">
  <div class="bars-title">① Cloudflare Computer · 完整 npm install（854 包 / 36,675 文件）</div>
  <div class="bar"><span class="bar__label">容器内 FUSE 挂载</span><i style="width:100%"></i><span class="bar__val">124.7 s</span></div>
  <div class="bar"><span class="bar__label">容器本地 ext4 磁盘</span><i style="width:51%"></i><span class="bar__val">63.9 s</span></div>
</figure>
<div class="cap"><b>图 2.1</b> 同一安装任务，容器本地磁盘的耗时约为 FUSE 挂载的一半。</div>
```

```css
.bars-title{font-size:16px;margin-bottom:6px}
.bar{display:grid;grid-template-columns:190px 1fr auto;gap:8px;align-items:center;font-size:16px;margin:3px 0}
.bar i{height:10px;border:1px solid var(--ink);background:#fff;display:block}
.bar i.is-solid{background:var(--ink)}
.bar i.is-pick{background:var(--marker)}
```

Choose paired bars only when the comparison is genuinely quantitative; never invent lengths. Draw the bar geometry through the hand-drawn line system where it is an outline. The chart's source or run label can sit inside the figure; the numbered takeaway caption belongs below.

## 11. Contents list, paired callouts, ordered steps

Cover contents list (place beside a short opening paragraph):

```html
<div class="cover-cols">
  <div class="main"><p>…</p></div>
  <div class="toc">
    <h4>目录</h4>
    <ol>
      <li><b>1</b><span>大家把数据集当成了不能动的</span><em>2</em></li>
      <li><b>2</b><span>数据成了底座，算法退到后面</span><em>3</em></li>
    </ol>
  </div>
</div>
```

```css
.cover-cols{display:grid;grid-template-columns:620px 372px;justify-content:space-between;margin-top:24px}
.toc h4{font-family:var(--sans);font-size:14px;letter-spacing:.28em;color:var(--muted);
  padding-bottom:10px;border-bottom:1.6px solid var(--ink);font-weight:700}
.toc ol{list-style:none;margin-top:6px}
.toc li{display:grid;grid-template-columns:30px 1fr 34px;gap:6px;align-items:baseline;
  padding:12px 0;border-bottom:.6px solid var(--rule);font-size:20px}
.toc li b{font-family:var(--serif-en);font-size:20px}
.toc li em{font-style:normal;font-family:var(--sans);font-size:13px;color:var(--muted);text-align:right}
```

Paired callout (one normal, one chosen/focal):

```html
<div class="prims">
  <div class="prim"><h4>论文里的默认前提</h4><p>数据给定、不能动，只比损失函数。</p></div>
  <div class="prim y"><h4>真实系统</h4><p>数据、特征、评测闭环都可以动。</p></div>
</div>
```

```css
.prims{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:18px}
.prim{position:relative;border:1.4px solid transparent;padding:16px 18px 14px}
.prim.y{background:var(--marker)}
.prim h4{font-family:var(--sans);font-size:18px;font-weight:700;letter-spacing:.02em}
.prim p{font-size:19px;line-height:1.56;margin-top:6px}
.prim::after{content:"";position:absolute;inset:-1.4px;border:1.4px solid var(--ink);
  filter:url(#inkbox);pointer-events:none}
```

Ordered steps / reading sequence:

```html
<div class="steps">
  <h5>读一篇 RSI 论文的固定顺序</h5>
  <ol>
    <li><b>1</b><span>先看对象：参数、上下文、记忆、Skill，还是工具与 Harness 代码。</span></li>
    <li><b>2</b><span>再看结构：链、树还是图；继承与分支怎么存、能不能退回。</span></li>
  </ol>
</div>
```

```css
.steps{position:relative;margin-top:18px;border:1.4px solid transparent;padding:18px 22px}
.steps h5{font-family:var(--sans);font-size:14px;letter-spacing:.24em;color:#555;margin-bottom:10px;font-weight:700}
.steps ol{list-style:none}
.steps li{display:grid;grid-template-columns:34px 1fr;gap:8px;font-size:23px;line-height:1.58;padding:8px 0}
.steps li b{font-family:var(--serif-en);font-weight:700}
.steps::after{content:"";position:absolute;inset:-1.4px;border:1.4px solid var(--ink);
  filter:url(#inkbox);pointer-events:none}
```

Use at most one filled paired callout per page, and only when there is a genuine "before/after" or "two positions" contrast. A sequence module is not an excuse to turn every page into numbered steps.
