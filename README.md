# Higs — Premium Hemp Pre-Rolls

> The ritual, redefined.

A premium, minimalist e-commerce website for Higs hemp pre-rolls. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

![Higs Brand](https://img.shields.io/badge/Built%20with-Next.js%2014-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8?style=flat-square)

---

## 🎨 Brand Aesthetic

**Matte minimalism** — Apple × Aesop × Houseplant

- **Colors:** Warm beige (#F0E4D6), matte textures, refined accents
- **Typography:** Fraunces (serif) + Inter (sans-serif)
- **Mood:** Calm • Confident • Modern Ritual

---

## 📦 Product Lines

### Higs Classic
*Premium Hemp Pre-Rolls*
The original ritual. Slow, even burn.
**Color:** Terracotta (#B45E3B)

### Higs Infused
*Premium Hemp Pre-Rolls*
Subtle aromatics. Natural finish.
**Color:** Sage Green (#7A9B73)

### Higs NIC+
*Premium Hemp Pre-Rolls*
The familiar ritual, refined. (Contains nicotine)
**Color:** Deep Navy (#122131) with bright green + (#22C55E)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Higs

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your site.

---

## 🏗️ Project Structure

```
higs/
├── app/                      # Next.js 14 App Router
│   ├── layout.tsx           # Root layout with Header/Footer
│   ├── page.tsx             # Homepage
│   ├── shop/                # Shop pages
│   │   ├── page.tsx         # Product grid
│   │   └── [slug]/          # Dynamic product pages
│   ├── about/               # About page
│   ├── journal/             # Editorial content
│   ├── stockists/           # Retail locations
│   ├── wholesale/           # Wholesale inquiry form
│   ├── faq/                 # FAQ with accordion
│   └── legal/               # Legal disclaimers
├── components/              # Reusable React components
│   ├── Header.tsx           # Sticky navigation
│   ├── Hero.tsx             # Editorial hero sections
│   ├── ProductCard.tsx      # Product display cards
│   ├── Footer.tsx           # Footer with newsletter
│   └── AgeGate.tsx          # Age verification modal (NIC+)
├── data/                    # Product data
│   └── products.json        # Product catalog
├── lib/                     # Utilities and config
│   └── config.ts            # App configuration
├── public/                  # Static assets
│   └── images/              # Product images (add here)
├── types/                   # TypeScript type definitions
│   └── product.ts           # Product data types
└── tailwind.config.ts       # Tailwind CSS configuration
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v3 |
| **Animations** | Framer Motion |
| **Fonts** | Google Fonts (Fraunces, Inter) |
| **Deployment** | Vercel |

---

## 📝 Available Scripts

```bash
# Development
npm run dev          # Start dev server on localhost:3000

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint
```

---

## 🎯 Features

✅ **Premium Design** — Warm beige aesthetic with matte textures
✅ **Responsive** — Mobile-first, fully responsive layout
✅ **Animations** — Smooth Framer Motion transitions
✅ **Product Catalog** — JSON-based product data
✅ **Age Gate** — Age verification for nicotine products
✅ **Newsletter** — Email capture in footer
✅ **SEO Optimized** — Meta tags and semantic HTML
✅ **TypeScript** — Fully typed for reliability
✅ **Performance** — Optimized for Core Web Vitals

---

## 🖼️ Adding Product Images

1. Add images to `/public/images/`:
   - `classic-pack.webp`
   - `infused-pack.webp`
   - `nicplus-pack.webp`

2. Images should be:
   - Format: WebP (preferred) or JPG/PNG
   - Size: Minimum 1200×1600px
   - Background: Warm beige (#F0E4D6) or clean white
   - Style: Matte finish, minimalist

3. See `/public/images/README.md` for detailed guidelines

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

**Quick Deploy:**

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy!

Your site will be live in ~2 minutes.

---

## ⚖️ Legal & Compliance

### Hemp Products (Classic & Infused)
- Hemp-derived, THC-free (<0.3% THC)
- Compliant with U.S. Farm Bill
- Not intended to treat or prevent disease

### Nicotine Products (NIC+)
- ⚠️ Contains nicotine (addictive chemical)
- Age restricted: 21+ only
- Age gate implemented via localStorage

---

## 🎨 Brand Colors

```css
--bg: #F0E4D6          /* Warm beige backdrop */
--paper: #FAF7F2       /* Soft off-white */
--ink: #23302A         /* Deep green charcoal */
--muted: #6E756F       /* Muted gray-green */

/* Product Line Colors */
--classic: #B45E3B     /* Terracotta */
--infused: #7A9B73     /* Sage green */
--nicNavy: #122131     /* Deep navy */
--nicPlus: #22C55E     /* Bright green + */
```

---

## 📄 License

Copyright © 2025 Higs. All rights reserved.

---

## 🤝 Contributing

This is a private commercial project. For inquiries, contact [hello@higs.co](mailto:hello@higs.co).

---

## 📧 Contact

- **Website:** [higs.co](https://higs.co) *(coming soon)*
- **Email:** hello@higs.co
- **Support:** legal@higs.co

---

**Built with care. Smoked with intention.**
