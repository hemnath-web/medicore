# Medicore — Premium Medical Care Landing Page

A pixel-perfect, fully responsive React landing page built as part of the **AEVEVO Technology** frontend developer internship assessment.

---

## ?? Live Demo

?? **[Live on Vercel](https://medicore-landing.vercel.app)** *(update after deployment)*

---

## ?? Tech Stack

| Technology | Purpose |
|---|---|
| **React.js 19** (Vite) | Functional components, JSX |
| **Vanilla CSS** (co-located per component) | Styling with CSS custom properties |
| **Framer Motion** | Scroll-triggered animations & micro-interactions |
| **React Router DOM** | Client-side routing (installed & ready) |
| **Lucide React** | Lightweight SVG icon library |

---

## ? Features

- ? **Pixel-perfect** recreation of the provided design reference
- ?? **Dark / Light mode** toggle with persistent `localStorage` preference
- ?? **Fully responsive** — Mobile (480px), Tablet (768px), Desktop (1200px)
- ??? **Framer Motion animations** — scroll-triggered whileInView, floating cards, logo marquee
- ? **Accessible** — semantic HTML5, ARIA labels, keyboard navigation, skip-to-content link, focus-visible rings
- ?? **SEO optimized** — meta description, Open Graph, Twitter Cards, heading hierarchy
- ? **Performance** — Vite bundle optimisation, font preconnect

---

## ?? Project Structure

```
medicore-landing/
+-- public/
¦   +-- favicon.svg
¦   +-- icons.svg
+-- src/
¦   +-- components/
¦   ¦   +-- Navbar/             # Fixed navbar with glassmorphism, mobile menu, dark toggle
¦   ¦   +-- Hero/               # Hero — floating cards, search widget
¦   ¦   +-- Features/           # 4 feature cards with micro-illustrations
¦   ¦   +-- Services/           # 3 service offering cards
¦   ¦   +-- TrustedBy/          # Auto-scrolling logo marquee + stats
¦   ¦   +-- Consultants/        # Doctor cards — ratings, booking, video call
¦   ¦   +-- AdditionalFeatures/ # Map visual + feature checklist
¦   ¦   +-- CTABanner/          # CTA purple gradient banner
¦   ¦   +-- Footer/             # Multi-column footer with newsletter + social
¦   +-- App.jsx                 # Root — dark mode state management
¦   +-- App.css
¦   +-- main.jsx
¦   +-- index.css               # Global CSS design tokens, utilities, a11y styles
+-- index.html                  # OG meta tags, skip-to-content link, font preload
+-- package.json
+-- vite.config.js
+-- README.md
```

---

## ?? Setup Instructions

### Prerequisites
- Node.js >= 18.x
- npm >= 9.x

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/medicore-landing.git
cd medicore-landing

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

### Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

---

## ? Requirements Checklist

### Core Requirements
- [x] React.js functional components
- [x] Vanilla CSS (co-located per component)
- [x] Responsive — Mobile, Tablet, Desktop
- [x] React Router DOM installed
- [x] Smooth scrolling
- [x] Hover effects on all interactive elements
- [x] Clean folder structure
- [x] Semantic HTML5
- [x] Reusable components

### Bonus Features
- [x] **Framer Motion** animations throughout
- [x] **Dark / Light mode** with localStorage persistence
- [x] **Accessibility** — skip links, focus rings, ARIA labels
- [ ] Lighthouse score > 90 *(run build + preview to audit)*

---

## ?? Sections Implemented

| Section | Description |
|---|---|
| **Navbar** | Fixed, glassmorphism on scroll, hamburger menu, dark toggle |
| **Hero** | Gradient BG, floating UI cards, search widget |
| **Features** | 4 cards — mobile app, chat, dashboard, booking |
| **Services** | 3 service cards |
| **Trusted By** | CSS marquee logo strip + stats grid |
| **Consultants** | 3 doctor cards — rating, availability, book + video |
| **Additional Features** | Map visual + feature checklist |
| **CTA Banner** | Purple gradient with golden highlight |
| **Footer** | Newsletter, links, social, app badges |

---

## ?? License

MIT License — built for educational and assessment purposes.

---

*Built with ?? by **Hemnath S** — hemnath@medicore.com | 7305630749*
