# Portfolio Asset Drop-In Guide

Place your optimized `.webp` images and PDF resume into the exact paths listed below.  
Until a file is added, the portfolio automatically displays a high-craft **Swiss Typographic Blueprint** placeholder showing the figure index, aspect ratio grid, and expected filename—zero broken image icons.

Once you drop a file in with the matching filename, the site renders it automatically on the next reload/build.

## Directory Structure

```text
public/
└── assets/
    ├── CV-Fatimah-Azzahra.pdf
    ├── ASSETS_README.md
    └── images/
        ├── portrait-hero.webp
        ├── doa-packaging-cover.webp
        ├── doa-packaging-grid.webp
        ├── doa-packaging-box.webp
        ├── doa-web-cover.webp
        ├── doa-web-desktop.webp
        ├── doa-web-mobile.webp
        ├── poster-kehumasan.webp
        ├── reel-ooaze.webp
        ├── reel-seminar.webp
        └── reel-kajeb.webp
```

## Recommended Image Specifications

| File Path | Section / Usage | Aspect Ratio | Recommended Size (px) | Target Max Size |
| :--- | :--- | :---: | :---: | :---: |
| `public/assets/images/portrait-hero.webp` | Hero Portrait (navy pinstripe blazer) | `3:4` | `1200 × 1600` | `< 250 KB` |
| `public/assets/images/doa-packaging-cover.webp` | Project 01 — Flagship Cover | `4:3` | `1600 × 1200` | `< 300 KB` |
| `public/assets/images/doa-packaging-grid.webp` | Project 01 — 8-Roast Hang-Tag Series | `4:3` | `1600 × 1200` | `< 300 KB` |
| `public/assets/images/doa-packaging-box.webp` | Project 01 — Tri-Lingual Illustrated Box | `4:3` | `1600 × 1200` | `< 300 KB` |
| `public/assets/images/doa-web-cover.webp` | Project 02 — Web Identity Cover | `4:3` | `1600 × 1200` | `< 300 KB` |
| `public/assets/images/doa-web-desktop.webp` | Project 02 — Desktop Storefront View | `16:9` | `1600 × 900` | `< 300 KB` |
| `public/assets/images/doa-web-mobile.webp` | Project 02 — Mobile Responsive View | `4:3` | `1600 × 1200` | `< 250 KB` |
| `public/assets/images/poster-kehumasan.webp` | Project 03 — PR Training Poster | `4:5` | `1200 × 1500` | `< 280 KB` |
| `public/assets/images/reel-ooaze.webp` | Reel 01 — OOAZE.DIMSUM Cover | `9:16` | `1080 × 1920` | `< 220 KB` |
| `public/assets/images/reel-seminar.webp` | Reel 02 — Seminar Kesehatan Mental | `9:16` | `1080 × 1920` | `< 220 KB` |
| `public/assets/images/reel-kajeb.webp` | Reel 03 — KAJEB TO YOUR SCHOOL | `9:16` | `1080 × 1920` | `< 220 KB` |
| `public/assets/CV-Fatimah-Azzahra.pdf` | Header & Contact `CV.PDF` Download | A4 PDF | Print-ready | `< 2 MB` |

## Optional Short-Form Video Hover Previews

If you want subtle muted video previews to play on hover over the Reels cards, drop short 3–6 second `.mp4` clips into `public/assets/videos/` and set `videoPreviewSrc` on the matching entry inside `src/data/portfolio.ts` (e.g. `"/assets/videos/reel-ooaze.mp4"`).

## Quick WebP Optimization Tips

- Export from Figma / Photoshop at `2x` or target pixel width above.
- Convert PNG/JPG to WebP at quality `80–85` using [Squoosh](https://squoosh.app) or `cwebp -q 82 input.png -o output.webp`.
- Keep all filenames lowercase with hyphens (matching the table above).
