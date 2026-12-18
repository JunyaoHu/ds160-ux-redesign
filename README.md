<div align="center">

# DS-160 UX Redesign Concept (Academic Prototype)
### 美国非移民签证电子申请系统（DS-160）现代化重构 · 课程设计作品

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0F2942?style=for-the-badge&logo=github)](https://junyaohu.github.io/ds160-ux-redesign/)
[![Deploy Status](https://img.shields.io/github/actions/workflow/status/JunyaoHu/ds160-ux-redesign/deploy.yml?branch=main&style=for-the-badge&label=Deploy&logo=github)](https://github.com/JunyaoHu/ds160-ux-redesign/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-C5A059?style=for-the-badge)](./LICENSE)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

**[Online Live Demo / 在线体验地址 → https://junyaohu.github.io/ds160-ux-redesign/](https://junyaohu.github.io/ds160-ux-redesign/)**

[English](#english-documentation) · [简体中文](#简体中文文档)

</div>

---

> [!WARNING]
> **DISCLAIMER / 重要免责声明**
>
> - **Academic UI/UX Prototype Only / 仅作学术课程设计展示**：This project is a **Modern Web Development & UI/UX Design** course project exploring how to modernize legacy government form workflows. It is **NOT** affiliated with, endorsed by, or connected to the U.S. Department of State or any government agency.
> - **100% Client-Side, Zero Data Collection / 纯前端本地运行，绝不上传数据**：There is **no backend server**, **no database**, and **no network transmission** of any form inputs. Everything stays strictly in your own browser's `localStorage`.
> - **Do Not Enter Real PII / 请勿填写真实个人敏感信息**：Please use the built-in **"Fill Demo Data / 填入示例数据"** button when testing instead of entering real passport numbers or national IDs.

---

## Screenshots / 界面演示

### 1. Official Portal Home (Unauthenticated / Entry State) · 官方门户首页（未进入申请状态）
Supports starting a new application (`AA00` ID generation), retrieving an existing application by ID, resuming a local browser draft, or importing a saved `.json` file.

![Portal Home](./docs/screenshots/landing.png)

### 2. 13-Step Form Workspace & Custom Searchable Controls · 13 步填报工作区
Restrained Diplomatic Navy (`#0F2942`) + Brass Hairline (`#C5A059`) aesthetic inspired by USWDS and GOV.UK, with custom searchable dropdowns, inline conditional reveal, and real-time progress tracking.

![Form Workspace](./docs/screenshots/form-workspace.png)

### 3. Review, E-Signature & Printable Confirmation Receipt · 核对、电子签名与确认页
Jump-to-edit summary cards, passport number e-signature verification, and a printable consular confirmation receipt with 2D verification QR code and JSON export.

![Confirmation Receipt](./docs/screenshots/confirmation.png)

---

<a id="english-documentation"></a>

## English Documentation

### Why Redesign DS-160? (Core Contributions)

The official CEAC DS-160 portal still relies on a legacy 2000s-era ASP.NET table layout. This project addresses five major UX pain points while preserving the **complete 13-step official DS-160 structure**:

| Dimension | Legacy CEAC DS-160 | This Redesign (`ds160-ux-redesign`) |
| :--- | :--- | :--- |
| **Session Persistence** | Hard 20-minute server timeout; frequent data loss | Real-time `localStorage` auto-save + JSON draft export/import |
| **Multilingual UX** | English-only UI with clunky hover tooltips | Native **11 official CEAC languages** selector (including RTL Arabic) |
| **Conditional Logic** | Full-page reload on every `Yes/No` radio click | Smooth inline progressive disclosure & `Does Not Apply` toggles |
| **Visual Hierarchy** | Dated table layout, unusable on mobile | Restrained Swiss/USWDS diplomatic design system, responsive layout |
| **Review & Errors** | Linear back-and-forth clicking to fix typos | Summary cards with 1-click jump-to-edit & passport match validation |

### Supported Official Languages (11)

`English` · `中文（简体）` · `中文（繁體）` · `Español` · `Français` · `日本語` · `한국어` · `Deutsch` · `Português` · `Русский` · `العربية (RTL)`

### Practical Use Case: Pre-Fill Practice & Material Preparation

Beyond an academic UI/UX redesign study, you can use this tool as a **local DS-160 rehearsal & preparation workspace**:
- **Practice Without Timeouts**: Walk through all 13 official sections in your preferred language to see every required question (telecodes, 5-year social media handles, travel history, family details) before opening the official CEAC site.
- **Export / Import JSON Drafts**: Click **Export JSON** in the top bar at any step to save a structured `.json` copy of your prepared answers locally, and re-import it anytime from the Portal Home page.

### Quick Start (Local Development)

```bash
# 1. Clone the repository
git clone https://github.com/JunyaoHu/ds160-ux-redesign.git
cd ds160-ux-redesign

# 2. Install dependencies
npm install

# 3. Start local dev server (http://localhost:5173)
npm run dev

# 4. Build for production
npm run build
```

### Deploy to Your Own GitHub Pages

This repository includes a pre-configured GitHub Actions workflow at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml):

1. Fork or push this repository to your GitHub account.
2. If your repository name is different from `ds160-ux-redesign`, update `base` in [`vite.config.ts`](./vite.config.ts):
   ```ts
   base: process.env.GITHUB_ACTIONS ? '/<your-repo-name>/' : '/',
   ```
3. Go to **Repository → Settings → Pages → Build and deployment → Source**, and select **GitHub Actions**.
4. Push any commit to `main` (or trigger manually under the **Actions** tab) to build and publish automatically.

---

<a id="简体中文文档"></a>

## 简体中文文档

### 项目背景与核心贡献

美国国务院现行的 CEAC DS-160 签证填报系统沿用早期 ASP.NET 表格布局，存在超时掉线、整页刷新、移动端不可用、多语言提示割裂等痛点。本项目作为**现代网页开发与设计课程大作业**，在**完整保留官方 13 步填报流程与字段规范**的前提下，进行了系统性的现代交互与视觉重构：

1. **克制严肃的官方政务视觉体系**：参考美国联邦网页设计系统（USWDS）与英国 GOV.UK 规范，采用外交深海军蓝（`#0F2942`）+ 暗金细线（`#C5A059`）与纯文字报头，兼顾权威感与现代精致度。
2. **告别 20 分钟超时焦虑**：所有输入实时保存至浏览器本地 `localStorage`，支持 JSON 导出备份与重新导入。
3. **官方 11 国语言完整支持**：内置简体中文、繁体中文、英语、西班牙语、法语、日语、韩语、德语、葡萄牙语、俄语、阿拉伯语（含 `dir="rtl"` 镜像排版）。
4. **门户首页与会话状态**：还原官方首页三大入口（开始新申请 / 找回已有申请 / 导入 JSON），并支持本地草稿一键续填与「保存并退出」。
5. **交互友好细节**：自定义可搜索下拉菜单、渐进式 Yes/No 展开、中文电报码/Book Number 语境提示、一键填入示例数据、可打印电子确认单（含二维核验码）。

### 实用场景：提前演练填报与资料准备

除了作为现代网页开发与设计课程的 UI/UX 重构案例外，本项目也适合作为 **DS-160 正式填报前的本地预填与演练工具**：
- **提前熟悉全流程并备齐材料**：在无超时压力的本地环境中，用母语逐项核对 13 个官方章节所需材料（如中文电码、近 5 年社交媒体账号、出境记录、父母出生日期等）。
- **随时导出 / 导入 JSON 草稿**：填报过程中可随时点击顶部 **「导出 JSON」** 将预填好的信息保存为结构化 `.json` 文件，方便后续在首页通过 **「导入本地 JSON 申请表」** 恢复查看，作为前往官方 CEAC 网站正式填报时的参考清单（所有数据仅存本地，不经过任何服务器）。

### 本地运行指南

```bash
# 1. 克隆仓库
git clone https://github.com/JunyaoHu/ds160-ux-redesign.git
cd ds160-ux-redesign

# 2. 安装依赖
npm install

# 3. 启动本地开发服务器（默认 http://localhost:5173）
npm run dev

# 4. 生产环境打包验证
npm run build
```

### GitHub Pages 自动部署说明

仓库已内置 [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) 工作流，可实现 `main` 分支推送后全自动构建与发布：

1. Fork 或推送本仓库到你的 GitHub 账号。
2. 如果你的仓库名不是 `ds160-ux-redesign`，请修改 [`vite.config.ts`](./vite.config.ts) 中的 `base` 路径：
   ```ts
   base: process.env.GITHUB_ACTIONS ? '/<你的仓库名>/' : '/',
   ```
3. 打开仓库的 **Settings → Pages → Build and deployment → Source**，将部署源设置为 **GitHub Actions**。
4. 每次向 `main` 分支 `git push` 代码（或在 **Actions** 页面手动触发 `workflow_dispatch`），GitHub Actions 会自动执行 `npm ci` → `npm run build` → 发布至 `https://<你的用户名>.github.io/<你的仓库名>/`。

### License

[MIT License](./LICENSE)
