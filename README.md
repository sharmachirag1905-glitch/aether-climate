# Aether Climate

A responsive, dark-themed multi-page website for Aether Climate, an air-conditioning repair shop in New York City.

## Run locally

```sh
npm install
npm run dev
```

The site includes Home, About, Reviews, and Order pages. The home page's split-AC model is an original interactive WebGL scene. A shared FAQ assistant offers predefined guidance and is not connected to an AI service.

The service-request form validates and prepares a local summary only. It does not submit or store requests because no booking backend is connected. The reviews page intentionally contains no fabricated testimonials.

## Images

The eight AC and repairer images in `public/images` were supplied for this site and used as provided. Home, About, Reviews, and Order each have a separate AC image and repairer image. Repairer images are illustrative and do not claim to show Aether Climate staff or service visits.

## GitHub Pages

The GitHub Actions workflow deploys the site to `https://sharmachirag1905-glitch.github.io/aether-climate/` when changes are pushed to `main`.

```sh
npm run lint
npm run build
```
