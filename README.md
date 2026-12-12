<div align="center">

# 🚀 Marc Carmona | Portfolio

**UX & Product Engineer · Interaction Architect · Rapid Prototyper**

A code-first personal portfolio engineered with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS 4**, and **Framer Motion**, showcasing production-ready digital products, scroll-linked motion systems, and UI/UX craft.

[![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

[ View Live → ](https://marccarmona.vercel.app/) · [ LinkedIn ](https://www.linkedin.com/in/marc-joseph-carmona) · [ GitHub ](https://github.com/Onlycarms)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🎬 Laser-Beam Preloader
Session-aware `0–100` numeric loader with a blurred ghost counter, animated laser progress bar, and curtain-lift exit transition.

</td>
<td width="50%">

### 🌟 Two-Phase Scroll Hero
Sticky desktop stage with spring-physics scroll handoff into Featured Work, route-linked stat counters, and an interactive tech stack popover.

</td>
</tr>
<tr>
<td>

### 📁 3D Tactile Folder Showcase
Interactive 3D perspective project folders on the home page that fan out layered WebP UI preview sheets on hover, focus, or touch viewport entry.

</td>
<td>

### 🗂️ Projects Archive & Fullscreen Modal
Dedicated `/projects` border-to-border editorial index of all 9 builds paired with a keyboard-accessible (`Esc`) fullscreen split-view carousel modal.

</td>
</tr>
<tr>
<td>

### 🧭 The Friction & The Fix + The Approach
Dual-audience About flow pairing a dark 4-card **The Friction & The Fix** problem-to-solution bento grid with an asymmetric 5/7 **The Approach** value breakdown.

</td>
<td>

### ⏳ Connected Experience Timeline
Dedicated `/experience` route mapping professional web developer traineeships and academic milestones along a connected vertical timeline.

</td>
</tr>
<tr>
<td>

### 🌓 Contrast-Aware Pill Navbar
Fixed top-left brand and burger menu pill that dynamically detects `[data-theme="dark"]` sections on scroll to invert its glassmorphic palette.

</td>
<td>

### 💬 Interactive CTA Footer & Modal
Dark footer with ambient gradient orbs, interactive SVG `MARC` stroke-hover typography (`2xl+`), and a spring-animated **Start a Project** modal.

</td>
</tr>
</table>

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js 16.1](https://nextjs.org/) (App Router, Server Components, `next/image`, `next/font` with Outfit & Inter) |
| **Library & Language** | [React 19.2](https://react.dev/), [TypeScript 6](https://www.typescriptlang.org/) (`strict: true`) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) (`@theme` design tokens), CSS Modules |
| **Motion & A11y** | [Framer Motion 12](https://www.framer.com/motion/) (`useScroll`, `useSpring`, `useTransform`, `useReducedMotion`) |
| **Quality & Assets** | ESLint 9, WebP asset pipeline (`scripts/optimize-images.mjs` with `sharp`) |

---

## 📂 Project Structure (Feature-Based Architecture)

```text
carmona-portfolio/
├── public/                       # Optimized WebP portrait, brand logo, & per-project screenshot suites
├── scripts/
│   └── optimize-images.mjs       # Batch PNG-to-WebP image converter powered by sharp
└── src/
    ├── app/                      # Thin Next.js App Router layer (Server Components & Metadata)
    │   ├── layout.tsx            # Root layout, Outfit/Inter fonts, radial dot-grid, & persistent Navbar
    │   ├── page.tsx              # Home route composing Preloader, Hero, Featured Projects, About, & Footer
    │   ├── projects/page.tsx     # /projects full editorial archive route
    │   └── experience/page.tsx   # /experience professional & academic timeline route
    ├── features/                 # Self-contained domain modules (components, data, utils, types, barrel API)
    │   ├── hero/                 # Sticky two-phase scroll hero stage, stats, & tech stack popover
    │   ├── projects/             # 3D tactile folder showcase, full archive list, & fullscreen detail modal
    │   ├── about/                # Dark "The Friction & The Fix" bento grid & "The Approach" breakdown
    │   ├── experience/           # Connected professional & academic timeline
    │   └── contact/              # Dark CTA footer & Start-a-Project inquiry modal
    └── shared/                   # Cross-cutting UI primitives, layout, site config, & global styles
        ├── components/
        │   ├── feedback/         # Session-aware Preloader
        │   ├── layout/           # Contrast-aware floating pill Navbar
        │   └── ui/               # Interactive SVG TextHoverEffect
        ├── config/               # Centralized site metadata & social links (site.ts)
        ├── styles/               # Tailwind CSS v4 @theme tokens & utility layers (globals.css)
        └── types/                # Ambient TypeScript declarations
```

---

## 📋 Projects Showcase

> Projects **01–03** are featured on the Home page's interactive 3D Folder Showcase; all **01–09** are available in the `/projects` archive.

<table>
<tr>
<th align="center">#</th>
<th align="left">Project</th>
<th align="left">Category</th>
<th align="left">Stack</th>
</tr>
<tr>
<td align="center"><strong>01</strong></td>
<td><strong>Alternatives Food Corp</strong> ★</td>
<td>Enterprise Website</td>
<td><code>Next.js</code> <code>Tailwind</code> <code>Three.js</code></td>
</tr>
<tr>
<td align="center"><strong>02</strong></td>
<td><strong>AFC Ticketing System</strong> ★</td>
<td>Internal Solution</td>
<td><code>Next.js</code> <code>Supabase</code> <code>Tailwind</code></td>
</tr>
<tr>
<td align="center"><strong>03</strong></td>
<td><strong>Alternatives Digital Ordering</strong> ★</td>
<td>Digital Ordering Platform</td>
<td><code>Next.js</code> <code>Supabase</code> <code>Tailwind</code></td>
</tr>
<tr>
<td align="center"><strong>04</strong></td>
<td><strong><a href="https://jobpinas.com/">Jobpinas ↗</a></strong></td>
<td>Job Platform (Internship)</td>
<td><code>React</code> <code>Tailwind</code> <code>Laravel</code></td>
</tr>
<tr>
<td align="center"><strong>05</strong></td>
<td><strong><a href="https://www.figma.com/design/n8EU03Kg7f2iOPwyIc7jDo/Bellsoft-Global-Design?node-id=261-38&p=f">Bellsoft Design ↗</a></strong></td>
<td>Figma Prototype</td>
<td><code>Figma</code> <code>UI/UX</code> <code>Prototype</code></td>
</tr>
<tr>
<td align="center"><strong>06</strong></td>
<td><strong>Maverick Racing</strong></td>
<td>E-Commerce Project</td>
<td><code>Next.js</code> <code>Tailwind</code></td>
</tr>
<tr>
<td align="center"><strong>07</strong></td>
<td><strong>E-Silangan</strong></td>
<td>Capstone Project</td>
<td><code>FlutterFlow</code> <code>UI/UX</code></td>
</tr>
<tr>
<td align="center"><strong>08</strong></td>
<td><strong>Gelline's Restaurant</strong></td>
<td>SIA Project (Online Ordering)</td>
<td><code>Next.js</code> <code>Tailwind</code></td>
</tr>
<tr>
<td align="center"><strong>09</strong></td>
<td><strong>Garage Music Studio</strong></td>
<td>SIA Project (Studio Booking)</td>
<td><code>Next.js</code> <code>Tailwind</code></td>
</tr>
</table>

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** `20.x` or later
- **npm** (or your preferred Node package manager)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Onlycarms/carmona-portfolio.git
cd carmona-portfolio

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server (`next dev --webpack`) |
| `npm run build` | Builds the application for production (`next build`) |
| `npm run start` | Starts the production Next.js server (`next start`) |
| `npm run lint` | Runs ESLint checks across the codebase (`eslint`) |
| `npm run typecheck` | Runs strict TypeScript type verification (`tsc --noEmit`) |
| `node scripts/optimize-images.mjs` | Batch-converts PNG project screenshots in `public/` to WebP |

---

## 📬 Contact

<table>
<tr>
<td align="center" width="33%">
<a href="https://marccarmona.vercel.app/">
<img src="https://img.shields.io/badge/Portfolio-marccarmona.vercel.app-2563EB?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Portfolio" />
</a>
</td>
<td align="center" width="33%">
<a href="https://www.linkedin.com/in/marc-joseph-carmona">
<img src="https://img.shields.io/badge/LinkedIn-marc--joseph--carmona-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
</a>
</td>
<td align="center" width="33%">
<a href="https://github.com/Onlycarms">
<img src="https://img.shields.io/badge/GitHub-@Onlycarms-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
</a>
</td>
</tr>
</table>

---

<div align="center">

**Designed & Engineered by Marc Carmona** · © 2026

</div>
