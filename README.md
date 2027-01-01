# Kuhle Nails and Beauty — Official Website & Digital Lookbook

**Tagline:** *"Redefining Beauty Across Africa."*  
**Developed by:** [VakaStack](https://vakastack.co.zw)

A fashion-forward, magazine-inspired digital flagship built for **Kuhle Nails and Beauty** (Cape Town, South Africa). Engineered with Next.js App Router, TypeScript, Tailwind CSS, GSAP ScrollTrigger, and Framer Motion, and configured for effortless static export (`out/`) and standard cPanel/Apache hosting.

---

## Quick Start (Local Development)

```bash
cd kuhle-nails-and-beauty
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Editing Business Data, Services, Branches & Photography

All business configuration is centralised in a single typed file:

- `src/data/kuhleData.ts`

From this single file, you can update:
- **`SITE_CONFIG`**: WhatsApp number (`+27 84 025 0419`), email (`kuhlenails@gmail.com`), social handles, VakaStack developer credit toggle, and `portfolioUsesConceptImagery` flag (flip to `false` once authentic client portfolio photos replace the editorial concept visuals to automatically switch the gallery title from *"Beauty Inspiration."* to *"Made by Kuhle."*).
- **`HERO_SLIDES`**: Three manual art-directed hero chapters (`01 Nail Artistry`, `02 Lashes & Brows`, `03 Beauty Academy`).
- **`SERVICES_CATALOGUE`**: Interactive numbered treatments, variations, durations, and ZAR pricing.
- **`NAIL_LOOKBOOK_SWATCHES`**: The 7 interactive nail polish colour swatches in *"Find Your Next Set."* with shareable query-parameter links (`?look=cherry-red#lookbook`) and prefilled WhatsApp requests.
- **`GALLERY_ITEMS`**: Asymmetric editorial masonry items with category filters and full-screen lightbox metadata.
- **`SALON_BRANCHES`**: Verified Cape Town studio addresses, general operating hours, and on-demand Google Maps embeds.

---

## Static Export & cPanel Deployment

`next.config.ts` is pre-configured with `output: "export"` and `trailingSlash: true`, and `public/.htaccess` includes Apache rewrite and caching rules.

1. Build the static production bundle:
   ```bash
   npm run build
   ```
2. Next.js generates a self-contained static site inside the `out/` folder (including `.htaccess`, `robots.txt`, `sitemap.xml`, `icon.svg`, and optimised `.webp` assets).
3. Upload the contents of `out/` directly into your cPanel `public_html/` directory (or compress `out/*` as a `.zip`, upload to `public_html/`, and extract in cPanel File Manager with *"Show Hidden Files"* enabled so `.htaccess` is preserved).
