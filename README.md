<div align="center">

# 🎬 Sangam Singh — Portfolio

### *Turning ideas into intelligent experiences.*

A cinematic, single-page portfolio built as an **interactive documentary** — ten chapters that trace the journey from a computer science student to a **Software Developer & AI Engineer**, with real projects, live coding dashboards, and measurable outcomes.

[![Live Site](https://img.shields.io/badge/🌐_Live_Site-sangam18.in-39FF88?style=for-the-badge)](https://www.sangam18.in)
[![GitHub](https://img.shields.io/badge/GitHub-sangamsingh18-181717?style=for-the-badge&logo=github)](https://github.com/sangamsingh18)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Sangam_Singh-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/sangam-singh-94a52633b)
[![Codolio](https://img.shields.io/badge/Codolio-sangam_singh_-67E8FF?style=for-the-badge)](#)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

![Hero](https://img.shields.io/badge/Hero-React_19_&_Vite_8-61DAFB?style=flat-square&logo=react)
![Motion](https://img.shields.io/badge/Motion-GSAP_·_Framer_Motion_·_Lenis-E879F9?style=flat-square)
![SEO](https://img.shields.io/badge/SEO-Complete-34D399?style=flat-square)

</div>

---

## 📸 Preview

| Desktop | Mobile |
|---|---|
| ![Desktop](./screenshots/desktop.png) | ![Mobile](./screenshots/mobile.png) |

> 📌 **Tip:** Replace the paths above with real screenshots from your live site (recommended size: 1440×900 desktop, 390×844 mobile). A short GIF of the hero + scroll journey works even better.

---

## ✨ Features

### 🎬 Cinematic Experience
- **Animated loader** — orbit ring, name reveal, progress counter
- **Orbital hero** — canvas starfield with rotating orbital rings, profile portrait with star-speckle overlay and cyan glow
- **Buttery smooth scrolling** — Lenis integrated with the GSAP ticker (single scroll system, no conflicts)
- **Scroll progress hairline** + drifting ambient dust parallax layer
- **Custom cursor** (desktop only) with magnetic buttons

### 📖 Story-Driven Chapters
1. **The Opening** — hero wordmark with per-letter jiggle hover & water-fill effect on **SINGH**
2. **The Story Begins** — journey timeline with scrubbed progress line
3. **The Evolution** — pinned horizontal scroll timeline (desktop), stacked on mobile
4. **The Builder** — project case studies (Datalytics AI, Apna Coach, InsightRAG, Tender Copilot, Chrome Extension, NeuralForge) with parallax visuals and ghost typography
5. **The Profession** — experience timeline with animated spine
6. **The Technical Universe** — interactive skills explorer
7. **Beyond the Projects** — animated stat counters
8. **Coding Profiles** *(live)* — real-time Codolio + GitHub dashboard (see below)
9. **The Foundation** — education & certifications
10. **What's Next / Let's Connect** — future vision + contact

### 📊 Live Coding Dashboard
Real API data — nothing hard-coded:

| Source | Data |
|---|---|
| **Codolio** | 668 DSA problems · Easy/Medium/Hard distribution · LeetCode rating 1,669 · 168-day max streak · 294 active days · submission heatmap · top topics |
| **GitHub** | Profile + avatar · public repos · stars/forks · languages by repo · contribution heatmap · recent repositories |

- Cyan-themed heatmaps with hover tooltips (no default green)
- **Sync now** button · LIVE indicators · 30-min cache + 24h stale fallback · per-panel retry
- Lazy-loads only when scrolled into view

### 🚀 Featured Hover Effects
- **SANGAM** — single-letter jiggle on hover
- **SINGH** — white liquid *water-fill* rises from the bottom on hover
- **AVAILABLE FOR OPPORTUNITIES** — neon-green (`#39FF88`) blinking status dot
- Per-letter multicolor footer watermark

---

## 🛠️ Tech Stack

### Frontend
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

### Animation & Motion
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-000000?style=for-the-badge&logo=lenis&logoColor=white)

### APIs & Data
![GitHub API](https://img.shields.io/badge/GitHub_API-181717?style=for-the-badge&logo=github&logoColor=white)
![Codolio API](https://img.shields.io/badge/Codolio_API-67E8FF?style=for-the-badge)

### Tooling & Deployment
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

### Fonts
![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=for-the-badge&logo=googlefonts&logoColor=white)

> Bricolage Grotesque · Instrument Serif · JetBrains Mono · Manrope · Orbitron

---

## 📂 Project Structure

```
sangam-singh-portfolio/
├── public/
│   ├── favicon.svg              # Orbital SS favicon
│   ├── og-image.png             # 1200×630 social share image
│   ├── sangam-portrait.jpeg     # Hero portrait (1254×1254)
│   ├── Sangam_Singh_Resume.pdf  # Downloadable résumé
│   ├── robots.txt               # Crawl rules
│   └── sitemap.xml              # Google sitemap
├── src/
│   ├── components/
│   │   ├── Hero.jsx             # Orbital hero + portrait
│   │   ├── Story.jsx            # Chapter 01 — The Story Begins
│   │   ├── Evolution.jsx        # Chapter 02 — pinned horizontal timeline
│   │   ├── Projects.jsx         # Chapter 03 — project case studies
│   │   ├── Experience.jsx       # Chapter 04 — profession timeline
│   │   ├── Skills.jsx           # Chapter 05 — technical universe
│   │   ├── Achievements.jsx     # Chapter 06 — stats & counters
│   │   ├── CodingProfiles.jsx   # Live Codolio + GitHub dashboard
│   │   ├── CodingHeatmap.jsx    # Shared cyan heatmap component
│   │   ├── Education.jsx        # Chapter 07 — foundation
│   │   ├── Contact.jsx          # Chapter 09 — let's connect
│   │   ├── Footer.jsx           # Watermark + socials
│   │   ├── Loader.jsx           # Intro loader
│   │   ├── Cursor.jsx           # Custom cursor (desktop)
│   │   ├── OrbitalCanvas.jsx    # Canvas starfield
│   │   ├── Reveal.jsx           # Scroll-reveal wrapper
│   │   ├── SectionHeading.jsx   # Word-mask animated headings
│   │   └── ScrollField.jsx      # Progress hairline + dust parallax
│   ├── data/
│   │   └── portfolio.js         # All content: profile, projects, skills…
│   ├── hooks/
│   │   ├── useSmoothScroll.js   # Lenis + GSAP ticker sync
│   │   ├── useScrollSpy.js      # Active chapter tracking
│   │   └── usePrefersReducedMotion.js
│   ├── lib/
│   │   ├── gsap.js              # GSAP + ScrollTrigger setup
│   │   ├── scroll.js            # scrollTo helpers, Lenis registry
│   │   └── codingProfilesApi.js # Codolio + GitHub API service (cached)
│   ├── styles/
│   │   ├── global.css           # Design tokens & base
│   │   ├── animations.css       # Keyframes, scroll field, reduced motion
│   │   ├── components.css       # Nav, loader, cursor, footer…
│   │   ├── sections.css         # Per-chapter styles
│   │   └── coding-profiles.css  # Live dashboard styles
│   ├── App.jsx                  # Composition root
│   └── main.jsx                 # Entry point
├── index.html                   # SEO meta, OG/Twitter, JSON-LD, GSC support
├── vite.config.js               # Build + GSC verification injection
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 20.19+ or 22.12+
- **npm**

### Install & Run

```bash
# Clone the repo
git clone https://github.com/sangamsingh18/sangam-singh-portfolio.git
cd sangam-singh-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:5173
```

### Build for Production

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

### Environment Variables (optional)

| Variable | Purpose |
|---|---|
| `VITE_GOOGLE_SITE_VERIFICATION` | Google Search Console HTML-tag token — injected at build time only when set. Never commit a real token. |
| `VITE_CODOLIO_USER_KEY` | Defaults to `sangam_singh_` |
| `VITE_GITHUB_USERNAME` | Defaults to `sangamsingh18` |

---

## 🔍 SEO & Performance

- **Meta:** unique title + description, canonical `https://www.sangam18.in/`
- **Open Graph & Twitter Cards** with 1200×630 share image
- **JSON-LD structured data** — connected `WebSite` + `Person` schema
- **`sitemap.xml` + `robots.txt`** (`Allow: /`, no `noindex`)
- Semantic HTML: exactly one `H1`, no skipped heading levels
- Descriptive `alt` text + dimensions on all images
- **Google Search Console** verification via build-time env injection (no placeholder code shipped)
- **Performance:** code-split chunks (React / animation / icons), transform-only animations, lazy-loaded APIs, 30-min cache with 24h stale fallback

---

## ♿ Accessibility

- Skip-link + visible keyboard focus states
- Semantic landmarks, labelled controls, focus-trapped mobile menu
- WCAG 2.1 A/AA axe checks pass (desktop, mobile, menu-open)
- `prefers-reduced-motion` disables loader, cursor, pinning, smooth scroll & non-essential animation
- No horizontal overflow from 320px upward
- Custom cursor is desktop-only; layouts adapt for touch

---

## ☁️ Deployment

The site is a **static build** — deploy `dist/` to any static host (Vercel recommended):

```bash
npm run build
# Deploy dist/ → index.html is the entry point
# Keep at root: Sangam_Singh_Resume.pdf · og-image.png · robots.txt · sitemap.xml
```

> Use `www.sangam18.in` as the primary domain. The repository's `vercel.json` redirects `sangam18.in` → `www.sangam18.in`; both domains must be attached and verified in Vercel. Do not configure a conflicting reverse redirect.

---

## 📬 Contact

<div align="center">

[![Email](https://img.shields.io/badge/Email-singhsangam1800@gmail.com-D44638?style=for-the-badge&logo=gmail&logoColor=white)](mailto:singhsangam1800@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-sangamsingh18-181717?style=for-the-badge&logo=github)](https://github.com/sangamsingh18)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-sangam--singh-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/sangam-singh-94a52633b)
[![Codolio](https://img.shields.io/badge/Codolio-sangam_singh_-67E8FF?style=for-the-badge)](https://codolio.com/profile/sangam_singh_)

**Sangam Singh** · Software Developer & AI Engineer · Vadodara, Gujarat, India

*Built with React, GSAP, and an obsession with details.*

</div>
