# 📸 PDF a Imágenes Online Gratis — Convertir PDF a JPG PNG

**Free PDF to Images converter.** Convert every PDF page to a high-resolution JPG or PNG image. Choose scale (1x, 1.5x, 2x, 3x), preview the gallery and download all images at once. No sign-up, no ads, 100% client-side.

🌐 **Demo en vivo / Live demo:** [miguelacm.es/tools/pdf-to-images](https://miguelacm.es/tools/pdf-to-images)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## ✨ Features

- 📸 **JPEG y PNG / JPEG and PNG:** JPEG for smaller files with white background; PNG for lossless with transparency
- 🔍 **4 escalas / 4 scale factors:** 1x (standard), 1.5x, 2x (recommended), 3x (print quality)
- 📊 **Barra de progreso / Progress bar:** Shows page-by-page rendering progress
- 🖼️ **Galería / Gallery:** Preview all converted pages in a responsive grid
- ⬇️ **Descarga masiva / Bulk download:** Download all images at once with staggered 80ms intervals
- 💾 **Descarga individual / Individual download:** Download any single page from the hover overlay
- 🔒 **Sin servidor / Zero server:** Rendered in browser via PDF.js (Mozilla) — your PDF never leaves your device
- 📦 **Embebible / Embeddable:** Use as iframe on any website

---

## 🚀 Quick start

```bash
git clone https://github.com/m-a-c-m/PDFToImages.git
cd PDFToImages
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables (optional)

```env
NEXT_PUBLIC_SITE_URL=https://miguelacm.es/tools/pdf-to-images
```

---

## 📦 Embed on your website

### Iframe (plug & play)

```html
<iframe
  src="https://miguelacm.es/embed/pdf-to-images"
  width="100%"
  height="700"
  style="border:none;border-radius:12px;"
  title="PDF to Images — miguelacm.es"
  loading="lazy"
></iframe>
```

### Link with attribution (recommended for backlink)

```html
<a href="https://miguelacm.es/tools/pdf-to-images" target="_blank" rel="noopener">
  PDF a imágenes gratis por MACM
</a>
```

> 💡 The link option generates a real backlink that benefits the project. Recommended if your platform supports custom HTML.

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 | React framework + SSG |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling |
| [pdf-lib](https://github.com/Hopding/pdf-lib) | 1 | PDF page count reading |
| [pdfjs-dist](https://github.com/mozilla/pdf.js) | 5 | PDF page rendering to canvas |
| [react-icons](https://react-icons.github.io/react-icons/) | 5 | Icons |

---

## 📄 License

MIT © [Miguel Ángel Colorado Marin (MACM)](https://miguelacm.es)

Built with ❤️ by **[MACM](https://miguelacm.es)** — Full Stack Developer & Cybersecurity Specialist from Guadalajara, Spain.

- 🌐 Portfolio: [miguelacm.es](https://miguelacm.es)
- 💼 LinkedIn: [linkedin.com/in/macm](https://www.linkedin.com/in/macm/)
- 🐙 GitHub: [github.com/m-a-c-m](https://github.com/m-a-c-m)
