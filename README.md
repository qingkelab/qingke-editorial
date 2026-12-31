# Qingke Editorial Skill

青稞社区的技术文章排版技能：把论文、长文、Talk 实录与调研笔记，做成**可编辑**的 3:4 轮播、纵向小册子或多页 PDF。

[![青稞 Editorial 产品页](docs/assets/meta/og.jpg)](https://qingkelab.github.io/qingke-editorial/)

在线产品页：[qingkelab.github.io/qingke-editorial](https://qingkelab.github.io/qingke-editorial/)（源文件在 `docs/`，由 GitHub Pages 发布）

- **风格**：白纸底、黑色衬线、青稞青（`#8FDCD4`）强调、手绘线条图表与边框、左右不对称双栏（正文 + 页边注）、底部自检行
- **技术路线**：HTML/CSS 排版 + SVG 重绘图表 + 无头 Chromium 渲染；文本与图表保持可编辑，不整页栅格化
- **人物资产**：内置青稞研究员与青稞团子（见 `assets/`），保留原色，不重画、不 AI 重生成
- **质检**：自带零依赖渲染 + 布局质检脚本，一次导出 PNG/PDF 和 `qa-report.json`
- **交付**：PDF + 每页 PNG + 可编辑 HTML + 结构化内容 JSON

## 目录

```text
qingke-editorial/
├── SKILL.md                       主入口：原则、输入、工作流、速查清单
├── references/
│   ├── content-craft.md           内容工艺：自然页数、保真、高亮主线、边注、原文图片
│   ├── design-system.md           画布、配色、字体、人物、页面骨架与必备 DOM 钩子
│   ├── components.md              可复用组件：标题、双栏、图表、表格、页脚、结尾模块
│   ├── diagrams-and-sketches.md   图解选型、手绘线框、SVG 滤镜与图注
│   └── rendering-and-qa.md        实现结构、打印 CSS、渲染命令、硬门禁与目检
├── scripts/
│   └── render_cards.mjs           渲染每页 PNG/PDF 并运行布局质检（无 npm 依赖）
├── assets/                        青稞人物素材
└── docs/                          产品页（GitHub Pages 源文件）
examples/
  rsi-8pages.pdf                   示例：读懂 RSI（8 页 3:4）
  agent-sandbox-9pages.pdf         示例：FS 是 State，OS 是 Compute（9 页 3:4）
```

## 安装

把运行时需要的四部分复制到技能目录（`README.md`、`examples/` 与 `docs/` 留在仓库里即可）：

```bash
mkdir -p ~/.agents/skills/qingke-editorial
cp SKILL.md ~/.agents/skills/qingke-editorial/
cp -R references scripts assets ~/.agents/skills/qingke-editorial/
```

这样 `SKILL.md` 里的 `references/` 链接、`scripts/render_cards.mjs` 和 `assets/` 都会随包可用；技能目录名应与 frontmatter 的 `name`（`qingke-editorial`）一致。

Agent 需要能读写文件并运行命令；渲染脚本要求 Node.js 22+（使用内置 WebSocket）和本机 Chrome/Chromium，不需要 `npm install`。

## 使用

对 Agent 说：

> 用 qingke-editorial 把这篇做成 3:4 轮播

例如：

- 「`/qingke-editorial https://qingkeai.online/blog/Agent-Sandbox-Infra`」
- 「把这篇文章做成 8 页 3:4 轮播，参考上次 RSI 那套」

Agent 会按 `SKILL.md` 的步骤按需读 `references/`：先做内容图和页面规划，再搭页面、画手绘图、渲染、按质检结果修订。

生成后可用同一脚本重新导出并跑质检（在项目目录内运行，脚本路径按实际安装位置调整）：

```bash
S=~/.agents/skills/qingke-editorial/scripts/render_cards.mjs
node "$S" --html editorial.html --out dist
node "$S" --html editorial.html --out dist --no-png --no-pdf
node "$S" --html editorial.html --out dist --strict
```

如果还没安装、就在本仓库里运行，把 `S` 换成 `scripts/render_cards.mjs`。

输出：

- `dist/pages/page-01.png` …（默认 1.5×）
- `dist/editorial.pdf`
- `dist/qa-report.json`

退出码：`0` 通过（允许提示），`2` 硬门禁失败或 `--strict` 下出现提示，`1` 结构或运行错误。

## 质检口径

**结构性错误**（退出码 1，不生成报告）：找不到 HTML/Chrome、没有 `.page`、各 `.page` 尺寸不一致、`--width/--height` 与页面不符。先修结构再谈排版。

**硬门禁**（退出码 2，写入 `qa-report.json`）：无横向/纵向溢出、页脚存在且页码等于实际 `n / N`、内容页有页眉且页码等于实际 `n / N`、内容页有 `.check` 自检行、页脚链接可点击、`<img>` 能加载、@font-face 无错误、SVG 文字没有被裁切。

**提示项**（需人工判断，可加 `--strict` 变成失败）：内容页底部留白过大、表格细胞末行孤字、输出目录有旧页图。

**独立单页封面**（只有一个 `.page.cover`）允许没有页眉、页脚、页码和自检行；多页册的封面仍按上面的骨架检查。

青稞是**不对称双栏**，右栏本来就比左栏短；两本旧示例的栏底差有几十到几百 px，不能套用其他技能的「双栏 14px 齐底」硬门禁。渲染脚本只报告栏底差，不把它当失败标准。详见 `references/rendering-and-qa.md`。

PDF 页尺寸取 `.page` 的宽高（按 96 dpi 换算），脚本会注入打印规则强制每个 `.page` 对应一页，不受源文件里不一致的 `@page` 影响；所有可见内容都应放在 `.page` 里。渲染时可设 `QINGKE_DEBUG=1` 查看各阶段耗时。

自动检查的边界：脚本不验证系统字体是否真的命中（缺字时会静默回退），也不检查 CSS 背景图；目检时留意这两项。PDF 没有出血、裁切和印前校验，需要正式印刷时另行处理。

## 规范要点

1. **内容保真**：数字、术语、归属、caveat 不改；压缩与编辑改写记录在交付说明；不编造结论或引文
2. **自然页数**：页数由内容密度决定，不注水凑页；一页一个承重观点；封面主标题保留原题或可辨认的缩短核心
3. **高亮是事实主线**：整篇高亮连起来应能读成一份简短事实摘要；不是挑漂亮句子
4. **页边注零复读**：只放五类硬信息（一手背景、术语机制、证据反例、判断标尺、同行观点），直接说事实，不用「术语 / 来源 / 说明」报幕
5. **视觉秩序**：白纸、墨黑、唯一青绿；图框、箭头、表格线全部手绘；文字与色块保持干净
6. **页面骨架固定，模块随内容变**：页眉 + 页码、编号章节标题、双栏、图/表、底部自检、页脚；但页面中段不套同一套模块顺序
7. **原文有图先检查**：只插入手绘未覆盖、能补充信息量的原图（照片 / UI 截图 / 带数据的论文图 / 头像），并附图注与「原图：」出处；与手绘图重复的原图不重复放
8. **人物资产原样使用**：青稞研究员与青稞团子不重画、不重上色；允许记录手册式灰阶处理；内页一个角色装置，封面可放研究员 + 小团子
9. **目检不可省**：先看缩略总览，再看封面、最密页、图表页与结尾页；渲染通过不等于排版合格

## 示例

| 示例 | 页数 | 源文 |
|---|---|---|
| `examples/rsi-8pages.pdf` | 8 | 《万字长文带你读懂 RSI（自进化，Self-Evolving）》 |
| `examples/agent-sandbox-9pages.pdf` | 9 | 《FS 是 State，OS 是 Compute》 |

## 与 textbook-cards 的取舍

参考了 MIT 许可的 [`howoneai/textbook-cards`](https://github.com/howoneai/textbook-cards) 之后，本技能吸收了：

- 短主文件 + 按需加载 `references/` 的分层结构；
- 渲染后自动跑质量门禁的思路，并以零依赖 CDP 脚本落地；
- 内容工艺：页数随内容生长、换页不注水、高亮作为事实主线、边注五类与零复读、图注写结论、「遮住文字还能看出机制」的图解测试。

明确没有照搬：

- 荧光黄配色、深色总览图和 `stickman-margin` 的用户头像火柴人流程——会破坏青稞的白纸 + 青绿 + 官方人物识别；
- 固定 JSON 驱动的统一页面模块，以及「每页必须同一套结构」的做法——青稞的页面骨架固定，但中段模块服从论证；
- 双栏底边 14px 内的硬门禁，以及固定的 18–42px 留白窗口——青稞不对称双栏的栏底差经常是几十到几百 px；
- 自动手绘化滤镜替换青稞已有的 SVG 抖动路径 / 墨线滤镜体系——两套笔触语言不混用。

`scripts/render_cards.mjs` 是本技能自己实现的：直接通过 Chrome DevTools Protocol 连接浏览器，不依赖 Playwright；已在仓库里的 RSI（8 页）、sandbox（9 页）示例上跑通，并针对 7→6 页改版后残留旧页图的情况补了检测。
