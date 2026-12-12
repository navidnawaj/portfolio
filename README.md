# Navid Nawaj — Portfolio

<div align="center">

<a href="https://www.navidnawaj.com">
  <img src="./public/images/social_card.png" alt="Navid Nawaj — Web Developer & ML Researcher" width="100%" />
</a>

<br />
<br />

[![Next.js](https://img.shields.io/badge/Next.js-16.3.5-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.8-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Sanity](https://img.shields.io/badge/Sanity-v6-f03e2f?style=flat-square&logo=sanity)](https://www.sanity.io/)
[![Bun](https://img.shields.io/badge/Bun-1.3-black?style=flat-square&logo=bun)](https://bun.sh/)

**[navidnawaj.com](https://navidnawaj.com)** · Personal portfolio of **Navid Nawaj** — Web Developer & ML Researcher.

</div>

---

## Overview

Personal portfolio, project showcase, blog, and digital resume built with Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 4, WebGPU shaders (`AeroShards`), and Sanity CMS.

### Key Features

- **Modern Core:** Next.js 16 App Router with Turbopack and React 19.
- **Interactive WebGPU Hero:** `AeroShards` glass shader background with mouse interaction, click pulse, and hold-to-gather physics via `vgpu`.
- **Headless CMS:** Embedded Sanity Studio v6 at `/studio` for projects, Shopify client work, blogs, client reviews, and games.
- **Command Palette:** Keyboard-first navigation (`⌘K` / `Ctrl+K`) powered by `cmdk`.
- **Contact Pipeline:** Transactional email API built with Resend and React Email, including MX validation and rate limiting.
- **SEO & LLM Endpoints:** Dynamic JSON-LD structured data, XML sitemap, `robots.txt`, `/llms.txt`, and `/llms-full.txt`.

---

## Getting Started

### Prerequisites

- **[Bun](https://bun.sh/)** (1.3+ recommended) or **Node.js** `>= 22.23.2`

### 1. Clone & Install

```bash
git clone https://github.com/navidnawaj/portfolio.git
cd portfolio
bun install
```

### 2. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID="your_project_id"
NEXT_PUBLIC_SANITY_DATASET="production"
NEXT_PUBLIC_SANITY_API_VERSION="2026-09-15"
SANITY_WEBHOOK_SECRET="your_webhook_secret"

# Resend Email Service
RESEND_API_KEY="re_your_resend_api_key"
```

### 3. Start Development Server

```bash
bun run dev
```

Visit [https://navidnawaj.com/](https://navidnawaj.com/).

---

## Author

**Navid Nawaj**

- Website: [https://navidnawaj.com](https://navidnawaj.com)
- GitHub: [@navidnawaj](https://github.com/navidnawaj)
- LinkedIn: [navidnawaj](https://www.linkedin.com/in/navidnawaj/)
- Email: [contact@navidnawaj.com](mailto:contact@navidnawaj.com)
