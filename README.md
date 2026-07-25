# Sarck Fusion — Demo Website

A React + Vite + Tailwind CSS demo site for Sarck Fusion Private Limited.
Dark forest-green theme, glassmorphism cards, scroll animations, and a
topographic contour-line motif referencing the Nilgiris hills.

## What's real vs. placeholder

This is a working, deployable demo. Before it's launch-ready, replace:

- **Logo** — currently a text wordmark in `src/components/Navbar.jsx` and
  `src/components/Footer.jsx`. Drop your real logo file into `public/`
  (e.g. `public/logo.svg`) and swap the markup for an `<img>` tag.
- **Images** — all photography currently comes from `picsum.photos` as
  neutral placeholders (see `src/data/products.js`, `src/pages/Gallery.jsx`,
  `src/pages/Home.jsx`, `src/pages/About.jsx`). Swap in real, royalty-free
  or your own farm photography — same URLs pattern, just change the `src`.
- **Copy** — product descriptions, testimonials, and certifications in
  `src/data/products.js` and `src/pages/Products.jsx` are demo text.
- **Contact form** — `src/pages/Contact.jsx` and the footer newsletter form
  in `src/components/Footer.jsx` only simulate submission. GitHub Pages
  can't run backend code, so wire these to a form service (Formspree,
  Getform, etc.) or a serverless function before launch.
- **WhatsApp number / phone / email** — placeholders in
  `src/components/WhatsAppFloat.jsx`, `src/components/Footer.jsx`, and
  `src/pages/Contact.jsx`.
- **Google Maps embed** — currently a styled placeholder box in
  `src/pages/Contact.jsx`; replace with your real embed `<iframe>`.
- **Knowledge Hub PDFs** — `src/pages/KnowledgeHub.jsx` links to `#`;
  point these at real files, e.g. `public/docs/your-file.pdf`.
- **Domain in SEO tags** — `index.html` and `public/sitemap.xml` currently
  reference `sarckfusion.com`; update to your real domain once you have one.

One caveat on SEO: this site uses **hash-based routing** (`/#/about`) so it
works on GitHub Pages with zero server configuration. Search engines mostly
handle this fine now, but if SEO on subpages matters a lot, consider
migrating to a static-generation framework (like Astro or Next.js export)
later — happy to help with that when you're ready.

## Local development

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

This starts a local dev server (usually at `http://localhost:5173`) with
hot reload.

## Build for production

```bash
npm run build
```

Outputs a static site into `dist/`.

## Deploy to GitHub Pages

**1. Push this project to a new GitHub repo:**

```bash
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/<your-username>/sarckfusion.git
git push -u origin main
```

**2. Set the correct base path** (only if your site will live at
`https://<username>.github.io/sarckfusion/` rather than a custom domain):

In `vite.config.js`, change:

```js
base: './',
```

to:

```js
base: '/sarckfusion/',
```

(`./` — the current default — works out of the box for a custom domain or
a root `username.github.io` repo, so you can often skip this step.)

**3. Deploy using the included script:**

```bash
npm run deploy
```

This builds the site and pushes `dist/` to a `gh-pages` branch using the
`gh-pages` package (already in `package.json`).

**4. Enable GitHub Pages:**

In your repo on GitHub: **Settings → Pages → Source**, select the
`gh-pages` branch, folder `/ (root)`, and save. Your site will be live at
`https://<your-username>.github.io/sarckfusion/` within a minute or two.

## Project structure

```
sarck-fusion/
├── public/              # robots.txt, sitemap.xml, favicon
├── src/
│   ├── components/      # Navbar, Footer, WhatsApp button, etc.
│   ├── data/             # Product & testimonial content
│   ├── hooks/            # useReveal (scroll-animation hook)
│   ├── pages/             # Home, About, Products, Knowledge Hub, Gallery, Contact
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
└── vite.config.js
```
