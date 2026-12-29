# Qingke Editorial Skill

青稞社区的技术文章排版技能：把论文、长文、Talk 实录与调研笔记，做成**可编辑**的 3:4 轮播长图或 A4 小册子。

- **风格**：白纸底、黑色衬线、青稞青（`#8FDCD4`）强调、手绘线条图表与边框、虚线技术框、左右不对称双栏（正文 + 页边注）、底部「自检」行
- **技术路线**：HTML/CSS 排版 + SVG 重绘图表 + 无头 Chromium 渲染；文本与图表保持可编辑，不整页栅格化
- **人物资产**：内置青稞研究员与青稞团子（见 `assets/`），不重画、不 AI 重生成
- **交付**：PDF + 每页 PNG + 可编辑 HTML + 结构化内容 JSON

## 目录

```
SKILL.md                    技能主文件（规范全文）
assets/                     青稞人物素材
examples/
  rsi-8pages.pdf            示例：读懂 RSI（8 页 3:4）
  agent-sandbox-9pages.pdf  示例：FS 是 State，OS 是 Compute（9 页 3:4）
```

## 安装

把 `SKILL.md` 与 `assets/` 放进你的技能目录（例如 `~/.agents/skills/qingke-editorial/`），或作为 Claude Code / Agent Skills 包使用。

## 使用

对 Agent 说：

> 用 qingke-editorial 把这篇做成 9 页轮播

例如：

- 「`/qingke-editorial https://qingkeai.online/blog/Agent-Sandbox-Infra`」
- 「把这篇文章做成 3:4 轮播，参考上次 RSI 那套」

## 示例

| 示例 | 页数 | 源文 |
|---|---|---|
| `examples/rsi-8pages.pdf` | 8 | 《万字长文带你读懂 RSI（自进化，Self-Evolving）》 |
| `examples/agent-sandbox-9pages.pdf` | 9 | 《FS 是 State，OS 是 Compute》 |

## 规范要点

1. 内容保真：数字、术语、归属与 caveat 不改；压缩需记录在交付说明
2. 视觉秩序：先排版后装饰；青色只用于「焦点 / 被选中的选项 / 推荐行」；图表的框线、箭头、表格线都用手绘线条
3. 每页骨架：页眉 + 页码、编号章节标题、双栏、图/表（编号 + 结论式图注）、底部自检、页脚
4. 图表必须编码概念，线条必须手绘：框图、对比、时间线、树/图、条形对比，SVG 内文字为真实文本
5. 渲染后逐页目检；用 overflow / spacer 数值校验分页
6. 参考图只借鉴版式与信息层级，不抄袭其文字、商标与角色
7. 原文有图先检查：只插入手绘未覆盖、能补充信息量的原图（照片 / UI 截图 / 带数据的论文图 / 头像），并附图注与「原图：」出处；与手绘图重复的原图不重复放
