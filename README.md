# DS-160 UX Redesign Concept (Academic Course Project)

> **DISCLAIMER / 重要声明**
>
> - **Non-Official / Academic Use Only**: This project is a **Modern Web Development & UI/UX Design course final project** exploring how to modernize legacy government form workflows. It is **NOT** affiliated with, endorsed by, or connected to the U.S. Department of State or any government agency.
> - **Zero Data Collection / 无数据上传**: This is a 100% client-side static web application. There is no backend server, no database, and no network transmission of form data. All inputs stay strictly in your own browser's `localStorage`.
> - **Do Not Enter Real PII / 请勿填写真实隐私信息**: When testing or previewing this project, please use the built-in **"Fill Demo Data / 填入示例数据"** button instead of entering real passport numbers, national IDs, or personal details.

---

## Core Design Contributions (核心设计贡献)

1. **Restrained Diplomatic Design System**: Inspired by USWDS and GOV.UK — authoritative `#0F2942` Navy + `#C5A059` hairline accents, typographic masthead, and crisp `6px` form geometry.
2. **11 Official CEAC Languages**: Supports English, Simplified Chinese, Traditional Chinese, Spanish, French, Japanese, Korean, German, Portuguese, Russian, and Arabic (with `dir="rtl"`).
3. **Zero Session-Timeout Anxiety**: Real-time `localStorage` auto-save, JSON export/import, and a Portal Home page supporting New Application / Retrieve by ID / Resume Local Draft.
4. **Complete 13-Step DS-160 Workflow**: Covers Getting Started, Personal Info 1 & 2, Travel, Companions, Previous U.S. Travel, Address & Social Media, Passport, U.S. Contact, Family, Work & Education, Security & Background, and Review & E-Signature Confirmation.

## Local Development

```bash
npm install
npm run dev
```
