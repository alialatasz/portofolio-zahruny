# Fatimah Azzahra Almuhdar — Personal Portfolio

[![Live Portfolio](https://img.shields.io/badge/LIVE_DEMO-fatimah--azzahra--portofolio.vercel.app-1B3B8C?style=flat-square&labelColor=111111)](https://fatimah-azzahra-portofolio.vercel.app/)

A custom-coded personal portfolio website designed strictly in the **Swiss Minimalist (International Typographic Style)** aesthetic—balancing disciplined architectural grids, visible `1px` hairlines, and upright neo-grotesque typography with the warm, sharp, detail-obsessed voice of a **Digital Business student and creative visual storyteller**.

> "Turning everyday details, bold ideas, and endless references into work with a pulse."

![Fatimah Azzahra Almuhdar Portfolio Preview](docs/preview.png)

*Live preview: [fatimah-azzahra-portofolio.vercel.app](https://fatimah-azzahra-portofolio.vercel.app/)*

---

## Design System

### Color Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| Primary Canvas (Paper) | `#F6F5F0` | Warm Swiss off-white editorial background |
| Secondary Surface | `#ECEAE3` | Subtle metadata bars, ledger rows & hover states |
| Primary Ink | `#111111` | High-contrast display headings & structural borders |
| Secondary Ink | `#575652` | Body copy, captions, indices & metadata |
| Hairline Border | `#D4D2CA` | Default `1px` mathematical grid lines |
| Signature Accent (Swiss Cobalt) | `#1B3B8C` | Primary CTAs, active borders & focus rings |
| Micro Accent (Terracotta) | `#C84B24` | Status dot, flagship badges & hover underlines |

### Typography

- **Display & Body:** `Inter` (loaded via `next/font/google`, strictly upright — no italics)
- **Indices & Metadata:** `JetBrains Mono` (`tabular-nums` for section numbers, years, aspect ratios, and live WIB time)
- **Geometry:** Sharp `0px–1px` radii, flat elevation, zero SaaS shadows

---

## Key Features & Architecture

- **Hybrid Case Study Routing:** Clicking any project on the homepage opens a full-screen Swiss `<dialog>` drawer via Next.js **Parallel & Intercepting Routes** (`@modal/(.)work/[slug]`) without losing scroll position—while opening `/work/[slug]` directly loads a statically generated (`SSG`), SEO-ready standalone case study page.
- **Digital Business Case Study Formula:** Every project follows a consistent 4-part structure:
  `Overview & Metadata Ledger` → `01 / The Challenge` → `02 / Strategy & Visual Direction` → `03 / Execution & Gallery` → `04 / Outcome & Business Value`.
- **Single Source of Truth (`src/data/portfolio.ts`):** All personal bio copy, education ledger, tools, workflow stages, capability pillars, case studies, short-form reels, and optional testimonials live in one strongly typed file. Updating content never requires editing JSX.
- **Graceful Swiss Blueprint Media Fallbacks:** The reusable `<SwissMediaFrame />` component automatically renders an intentional typographic blueprint (figure index, aspect ratio grid, and expected filename) when an image file is missing—zero broken browser image icons.
- **Smart `CV.PDF` Handling:** Checks whether `/assets/CV-Fatimah-Azzahra.pdf` exists; if not yet uploaded, seamlessly opens a print-optimized Swiss Web CV at `/cv` (with 1-click **Print / Save PDF**).
- **Conditional Testimonials:** Includes a `showTestimonials` flag (`false` by default) so zero fabricated quotes ever appear on the live site.
- **Interaction-Deferred Contact Form:** Supports Web3Forms/Formspree via `NEXT_PUBLIC_FORM_ENDPOINT` with automatic `mailto:` fallback, plus 1-click email copy with live-region announcement (`COPIED`).
- **Accessibility & Motion Discipline:** Semantic landmarks, keyboard focus rings, live WIB (`UTC+7`) clock, and Framer Motion choreography honoring `prefers-reduced-motion`.

---

## Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4
- **Motion:** Framer Motion (`[0.22, 1, 0.36, 1]` Swiss easing)
- **Icons:** Lucide React (`1.5px` stroke weight)

---

## Project Structure

```text
├── public/
│   └── assets/
│       ├── ASSETS_README.md          # Image filenames, aspect ratios & compression tips
│       ├── CV-Fatimah-Azzahra.pdf    # (Drop-in slot) Resume PDF
│       └── images/                   # (Drop-in slot) Optimized .webp visuals
└── src/
    ├── app/
    │   ├── @modal/
    │   │   ├── default.tsx
    │   │   └── (.)work/[slug]/page.tsx   # Intercepting Swiss drawer route
    │   ├── cv/
    │   │   ├── page.tsx                  # Printable Swiss Web CV fallback
    │   │   └── PrintButton.tsx
    │   ├── work/[slug]/page.tsx          # Standalone SSG case study route
    │   ├── globals.css                   # Swiss tokens, blueprint grid & print CSS
    │   ├── layout.tsx                    # Fonts, SEO metadata & parallel modal slot
    │   └── page.tsx                      # Homepage composing all Swiss sections
    ├── components/
    │   ├── layout/                       # Sticky Header & Footer
    │   ├── sections/                     # Hero, About, Capabilities, Work, Reels, Testimonials, Contact
    │   ├── ui/                           # SwissMediaFrame, Reveal, LiveWibClock, SectionHeader, CvButton
    │   └── work/                         # CaseStudyArticle & CaseStudyDrawer
    └── data/
        └── portfolio.ts                  # Centralized typed content & case study data
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Type-check, lint, and build for production
npx tsc --noEmit
npm run lint
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Updating Content & Media

1. **Edit Copy, Projects, Reels, or Social Links:** Open [`src/data/portfolio.ts`](src/data/portfolio.ts). A commented template object is included at the bottom of `projects` to add a 4th case study cleanly.
2. **Add Real Photos & PDF Resume:** Follow the exact filenames and aspect ratios listed in [`public/assets/ASSETS_README.md`](public/assets/ASSETS_README.md). Blueprint placeholders automatically switch to your real `.webp` images once dropped in.
3. **Enable Collaborator Testimonials:** Add real quotes to `testimonials` in `src/data/portfolio.ts` and change `showTestimonials` from `false` to `true`.
4. **Connect Contact Form Endpoint (Optional):** Create `.env.local` and add:

   ```env
   NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-form-id
   ```

   Without this variable, the form gracefully opens a pre-filled `mailto:` draft to `zahrazahruny@gmail.com`.

---

## Deploying to Vercel

1. Push updates to the `main` branch on GitHub.
2. Import this repository in [Vercel](https://vercel.com/new) (Next.js is auto-detected).
3. *(Optional)* Add `NEXT_PUBLIC_FORM_ENDPOINT` under **Project Settings → Environment Variables**.
4. Click **Deploy**.

---

## Contact

- **Name:** Fatimah Azzahra Almuhdar
- **Location:** Bondowoso, East Java, Indonesia (`UTC+7`)
- **Email:** [zahrazahruny@gmail.com](mailto:zahrazahruny@gmail.com)
- **LinkedIn:** [linkedin.com/in/fatimah-azzahra7](https://www.linkedin.com/in/fatimah-azzahra7)
