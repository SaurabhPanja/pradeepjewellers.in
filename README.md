# Pradeep Jewellers

Official website for **Pradeep Jewellers** — a custom jewelry store located in Nadiad, Gujarat, India. The site enables customers to request custom jewelry quotes, explore product categories, and learn about savings plans.

🌐 **Live Site:** [pradeepjewellers.in](https://pradeepjewellers.in)

---

## ✨ Features

- **Custom Quote System** — Upload jewelry designs/inspiration and get estimates via WhatsApp
- **Suvarna Vriddhi Yojana** — Gold savings scheme with 12+1, 18+2, and 24+3 month plans
- **Product Categories** — Rings, Earrings, Necklace Sets, Bangles, Mangalsutra, Bridal Sets
- **WhatsApp Integration** — Direct communication channel for quotes and inquiries
- **SEO Optimized** — Complete meta tags, Open Graph, Twitter Cards, and JSON-LD structured data
- **Responsive Design** — Mobile-first with sticky CTA buttons for mobile users
- **Google Maps Integration** — Embedded map with directions to the store

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [Astro](https://astro.build) | Static site generator |
| TypeScript | Type-safe configuration |
| CSS | Custom styling with CSS variables |

---

## 📁 Project Structure

```
pradeepjewellers.in/
├── public/
│   └── favicon.svg           # Site favicon
├── src/
│   ├── config/
│   │   └── siteConfig.ts     # Central site configuration
│   ├── layouts/
│   │   └── BaseLayout.astro  # Main layout with header, footer, SEO
│   ├── pages/
│   │   ├── index.astro       # Homepage
│   │   ├── get-quote.astro   # Quote request page
│   │   ├── products.astro    # Product categories
│   │   ├── craftsmanship.astro
│   │   ├── contact.astro
│   │   ├── testimonials.astro
│   │   ├── suvarna-vriddhi-yojana.astro  # Savings scheme
│   │   ├── privacy-policy.astro
│   │   ├── terms.astro
│   │   ├── thank-you.astro
│   │   ├── robots.txt.ts     # Dynamic robots.txt
│   │   └── sitemap.xml.ts    # Dynamic sitemap
│   └── styles/
│       └── global.css        # Global styles
├── astro.config.mjs          # Astro configuration
├── tsconfig.json             # TypeScript configuration
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18.14.1 or higher
- npm, pnpm, or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/pradeepjewellers.in.git
cd pradeepjewellers.in

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

The site will be available at `http://localhost:4321`

### Build

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## ⚙️ Configuration

All site-wide settings are centralized in `src/config/siteConfig.ts`:

| Setting | Description |
|---------|-------------|
| `siteUrl` | Production URL |
| `businessName` | Store name |
| `address` | Physical store address |
| `phone` / `phoneDial` | Contact number |
| `hours` | Business hours |
| `whatsapp` | WhatsApp link for inquiries |
| `instagram` / `facebook` | Social media links |
| `email` | Contact email |
| `map.embedSrc` | Google Maps embed URL |
| `map.directions` | Google Maps directions URL |
| `meta.description` | Default SEO description |
| `meta.keywords` | SEO keywords |

### Customization Checklist

Before deploying, update these placeholders in `siteConfig.ts`:

- [ ] Replace `<YOUR_HANDLE>` in Instagram URL
- [ ] Replace `<YOUR_PAGE>` in Facebook URL
- [ ] Update Google Maps embed URL with exact coordinates
- [ ] Add product images to replace design placeholders

---

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, categories, testimonials |
| `/get-quote` | Quote request form |
| `/products` | Product category showcase |
| `/craftsmanship` | Artisan craftsmanship details |
| `/suvarna-vriddhi-yojana` | Gold savings scheme information |
| `/contact` | Contact information and map |
| `/testimonials` | Customer reviews |
| `/privacy-policy` | Privacy policy |
| `/terms` | Terms and conditions |
| `/thank-you` | Post-submission confirmation |

---

## 🧞 Commands

| Command | Action |
|---------|--------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview production build locally |
| `npm run astro ...` | Run Astro CLI commands |

---

## 🚢 Deployment

The site generates static HTML and can be deployed to any static hosting:

- **Vercel** — `npx vercel`
- **Netlify** — Connect repo or `npx netlify deploy`
- **GitHub Pages** — Use GitHub Actions
- **Cloudflare Pages** — Connect repo in dashboard

The build output is in the `dist/` folder.

---

## 📞 Contact

**Pradeep Jewellers**  
Santh Bazzar, Amdavadi Bazar Road  
Nadiad, Gujarat 387001, India

- **Phone:** +91 91377 48980
- **Email:** info@pradeepjewellers.in
- **Hours:** Mon–Sat: 10:00 AM – 8:00 PM | Sunday: Closed

---

## 📝 License

This project is proprietary software for Pradeep Jewellers. All rights reserved.
