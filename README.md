# UI Tutorial Video Kit

一套用 AI 自动化制作高质量软件操作短视频的开源工具包（Agent Skill + 可编辑时间轴工程模板）。

适用于**产品功能演示、新用户上手教程（Onboarding）、帮助中心配视频及软件测评**等场景。只需提供核验过的软件界面关键帧、操作时点与配音字幕，即可复用**镜头推拉跟随、鼠标点击光晕、局部放大浮窗、步骤卡与音画对齐**，已跨 **5 款软件** 验证产出 **14 支** 30~60 秒高清操作教程成片。

> **免责与开源说明**：下方展示成片仅用于软件操作教学流程与多模态工程能力演示，相关软件界面与商标版权归原厂商所有；仓库 `example/` 附带零版权依赖的自制「反馈台账」最小可运行模板，方便开发者直接体验和二次开发。

---

## 成片展示（跨软件复用实测）

### 案例 1：AI 桌面产品教程 — 搭子（DuMate）「长文摘要保留关键数字」
> 展示**丝滑镜头推拉、打字机提示词输入、`等待已压缩` 状态标注、右侧分栏文档预览与关键比例核对高亮**。

![搭子长文摘要成片预览](assets/demo_dumate.gif)

- 完整有声高清成片（30 秒，1080p）：[showcase/dumate-summary-demo.mp4](showcase/dumate-summary-demo.mp4)

---

### 案例 2：传统办公软件教程 — Excel「按地区汇总销售额（数据透视表 + 透视图）」
> 展示**本机实拍界面还原、00:19 处局部放大浮窗（`行：地区 / 值：求和项`）、簇状柱形图生成与逐行汇总核对（3400+4500+3100=11000）**。

![Excel数据透视表成片预览](assets/demo_excel.gif)

- 完整有声高清成片（39 秒，1080p）：[showcase/excel-pivot-demo.mp4](showcase/excel-pivot-demo.mp4)

---

## 1. 跨软件批量验证概况（累计 14 支成片 / 5 款软件）

同一套 Skill 与公共时间轴层已在 5 款不同形态的软件上验证复用（详见 [docs/cases.md](docs/cases.md)）：

| 软件 | 形态 | 成片数 | 核心验证能力 |
| --- | --- | ---: | --- |
| **搭子（DuMate）** | AI 桌面 Agent | 9 | 附件上传、提示词输入、长耗时压缩提示、分栏文档与文件库核验 |
| **WorkBuddy** | AI 办公工具 | 2 | 本机实拍，验证关闭独立步骤卡后纯靠原生界面 + 推近 + 字幕引导 |
| **Excel** | 传统桌面表格 | 1 | 本机实拍，复杂弹窗与字段区局部放大浮窗、数值逐行核对 |
| **Windows 画图** | 系统桌面工具 | 1 | 本机实拍，像素缩放与另存结果尺寸校验 |
| **飞书多维表格** | Web SaaS | 1 | 基于官方帮助文档重建界面（表单收集与状态分组） |

---

## 2. 核心架构：公共动效层与软件界面层解耦

```mermaid
flowchart LR
    A[真实界面核验 & 操作表] --> B[脚本与语气标注]
    B --> C[配音试听 & 词级时间戳对齐字幕]
    C --> D[公共运行时: 时间轴 / 鼠标 / 高亮 / 镜头推拉]
    D --> E[OpenFilm 确定性逐帧渲染 frame-t]
    E --> F[9 维成片验收表 & MP4 交付]
```

**关键工程约束（完整规范见 [ui-user-guide-video/SKILL.md](ui-user-guide-video/SKILL.md)）：**
- **拒绝生成式重画 UI**：精确操作界面采用真实实拍或高保真 HTML/CSS 重建，杜绝 AI 幻觉错字。
- **先声音后画面**：严格按 `脚本 → 配音试听 → 音频对齐字幕 → 按语义编排点击与运镜 → 混音验收` 顺序，彻底杜绝音画错位。
- **可定位时间轴（Deterministic Seek）**：画面完全由 `frame(t)` 确定性驱动，不依赖实时时钟或随机数，支持任意时间点抽帧复核与局部重渲染。
- **解耦复用**：时间轴、鼠标指针、高亮框、字幕放在公共层；各软件仅维护自己的截图、控件锚点与演示数据。

---

## 3. 如何安装到你的 AI Agent（支持主流国内外 Agent）

本项目遵循通用 **Agent Skills 规范**（`ui-user-guide-video/SKILL.md`），不绑定特定大模型或商业素材。

- **前置运行环境（渲染视频必需）**：**Node.js ≥ 22.2**，以及 **FFmpeg（需同时包含 `ffmpeg` 与 `ffprobe` 并在系统 `PATH` 中）**。
- **已实测验证**：
  - **Codex**（Windows + Node.js 24 + FFmpeg 9 + OpenFilm 0.2.6 实测批量渲染通过）
  - **WorkBuddy**（实测基于真实 1080p 截图完成中文配音、字幕与局部推近放大渲染出片）
- **兼容生态（按同一规范接入）**：任何支持读取本地文件与运行终端命令的 Agent（如 **Claude Code、Antigravity、Cursor、搭子 DuMate、Trae**，以及接入 DeepSeek 等模型的命令行 Agent）。

| 接入方式 | 操作方法 |
|---|---|
| **安装为本地 Skill** | 将 `ui-user-guide-video/` 复制到你的 Agent 技能目录（如 `~/.gemini/config/skills/`、`~/.codex/skills/`、`~/.claude/skills/` 或工作区 `.agents/skills/`） |
| **零安装直接用** | 直接把 [ui-user-guide-video/SKILL.md](ui-user-guide-video/SKILL.md) 提供给你的 AI，发一句：<br>`请读取 ui-user-guide-video/SKILL.md，根据我提供的软件界面截图和操作流程，制作 60 秒内含配音字幕的操作教程并交付可编辑工程。` |

---

## 4. 快速运行最小开源模板（Starter Template）

为方便无版权包袱地本地试跑，`example/` 目录内置了一个 12 秒自制「反馈台账」最小可运行工程（含静音演示 [example/demo.mp4](example/demo.mp4) 与可编辑字幕 [example/assets/demo.srt](example/assets/demo.srt)）。

确认已安装 **Node.js ≥ 22.2** 和 **FFmpeg（含 `ffprobe`）** 后，在终端运行：

```sh
cd example
npx -y openfilm@0.2.6 look
npx -y openfilm@0.2.6 render --fps 30 --out tutorial.mp4
```

### 替换为你自己的软件（5 步复用）
1. 跑通真实业务流程并截取同尺寸关键帧（入口、操作、结果），放入 `example/assets/`。
2. 在 `example/config.js` 更新图片路径、尺寸、高亮框与鼠标像素坐标（时间以单镜头开始为零点）。
3. 在 `example/film.html` 编排镜头顺序与起止时间；实拍自带鼠标时可隐藏公共层 `cursor`。
4. 接入配音时，先试听确认发音，再依据实际音频生成对齐 VTT 字幕，导出时加上 `--subtitles`。
5. 按 [SKILL.md](ui-user-guide-video/SKILL.md) 中的 **9 维成片验收表** 逐项检查后交付。

---

## 5. 仓库目录结构

```text
ui-tutorial-video-kit/
├─ README.md                        项目首页（含跨软件动图展示与快速上手）
├─ assets/
│  ├─ demo_dumate.gif               搭子长文摘要精华预览 GIF
│  └─ demo_excel.gif                Excel 数据透视表精华预览 GIF
├─ showcase/
│  ├─ dumate-summary-demo.mp4       搭子完整有声成片（30s, 1080p）
│  └─ excel-pivot-demo.mp4          Excel 完整有声成片（39s, 1080p）
├─ ui-user-guide-video/
│  ├─ SKILL.md                      完整制作规范、OpenFilm 契约与 9 维验收标准
│  └─ agents/openai.yaml            Skill 元数据与默认调用提示
├─ example/                         零版权依赖的最小可运行 OpenFilm 模板
│  ├─ film.html / config.js / scene.js / scene.css
│  ├─ demo.mp4                      12 秒最小模板渲染产物
│  └─ assets/                       自制截图、demo.srt 与演示数据
└─ docs/
   ├─ cases.md                      5 款软件 14 支成片详细验证记录
   └─ release.md                    环境版本与发布说明
```
