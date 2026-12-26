# BVP Infra Projects

[![Next.js](https://img.shields.io/badge/Next.js-16.5.2-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3.1-149ECA?logo=react&logoColor=white)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?logo=greensock&logoColor=white)](https://gsap.com)
[![Lenis](https://img.shields.io/badge/Lenis-1.3-071626)](https://lenis.darkroom.engineering)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

Corporate website for **BVP Infra Projects**, a company delivering commercial construction, workplace interiors and infrastructure solutions. The site presents the company's services, project photography and client list, and gives visitors a direct way to start an enquiry.

Built with the Next.js App Router, Tailwind CSS and GSAP, with an editorial, architecture-led visual direction.

## Table of Contents

1. [About BVP Infra Projects](#about-bvp-infra-projects)
2. [Website Features](#website-features)
3. [Pages and Routes](#pages-and-routes)
4. [Contact Form and WhatsApp](#contact-form-and-whatsapp)
5. [Technology Stack](#technology-stack)
6. [GSAP Animation Architecture](#gsap-animation-architecture)
7. [UI/UX and Design System](#uiux-and-design-system)
8. [Project Folder Structure](#project-folder-structure)
9. [Image and Asset Management](#image-and-asset-management)
10. [Installation and Setup](#installation-and-setup)
11. [Environment Variables](#environment-variables)
12. [Development Commands](#development-commands)
13. [Build and Production Deployment](#build-and-production-deployment)
14. [SEO and Performance](#seo-and-performance)
15. [Responsive Design](#responsive-design)
16. [Contact Information](#contact-information)
17. [License](#license)

## About BVP Infra Projects

BVP Infra Projects plans, coordinates and builds commercial interiors, civil construction, office renovation and workplace infrastructure with a single team, from first concept to final handover. The site's tagline is *"Building Spaces, Creating Possibilities."*

The website lists eight service disciplines:

- Civil Construction
- Commercial Interior Works
- Office Renovation & Modification
- Electrical Works
- HVAC & Plumbing
- Facility Maintenance
- Painting & Flooring
- Labour Supply & Project Execution

Its project portfolio covers work for Phoenix Group, Infosys and Wipro, and the client list includes Infosys, Wipro, Coinbase, Phoenix, COWRKS, EFS Facilities Services, CBRE, TIFR Hyderabad, NTT DATA, ICICI Bank and Virtusa.

## Website Features

- Six App Router pages sharing a common navbar and footer.
- Animated preloader on the first visit of a browser session.
- Floating WhatsApp chat button on every page ([FloatingWhatsApp.jsx](src/components/common/FloatingWhatsApp.jsx)).
- Homepage with a hero, philosophy, services preview, a pinned horizontal featured-projects gallery, a client logo marquee, a "Why BVP" section and a contact call-to-action.
- Projects page with a category filter, a stage legend (completed work, site progress, design render) and per-client project sections.
- Native `<dialog>` lightbox for project photographs ([ProjectDetail.jsx](src/components/pages/ProjectDetail.jsx)).
- Services dropdown in the navbar that links to individual service anchors on `/services`.
- Enquiry form that opens WhatsApp with the message pre-filled, plus a direct WhatsApp chat link. See [Contact Form and WhatsApp](#contact-form-and-whatsapp).
- Smooth scrolling with Lenis, driven by the GSAP ticker.
- Animated client logo marquee with a pause control.
- Back-to-top button, skip-to-content link and a custom 404 page.
- Reduced-motion support throughout, plus a `<noscript>` fallback that keeps content visible without JavaScript.
- Route metadata, Open Graph / Twitter images, `robots.txt`, `sitemap.xml` and Organization JSON-LD.

## Pages and Routes

All pages are implemented with the Next.js App Router under [src/app/](src/app).

| Route | File | Description |
|---|---|---|
| `/` | [page.js](src/app/page.js) | Home. Composes `Hero`, `Philosophy`, `Services` (preview), `FeaturedProjects`, `Clients` (preview), `WhyBVP` and `ContactCTA`. |
| `/about` | [about/page.js](src/app/about/page.js) | About. Hero, company introduction, vision and mission, philosophy list, a scroll-driven project process, an "Impact" section with animated counters, and a CTA band. |
| `/services` | [services/page.js](src/app/services/page.js) | Services. A page header, the list of eight disciplines (each with an anchor like `#service-civil`), an execution-approach section and a CTA band. |
| `/projects` | [projects/page.js](src/app/projects/page.js) | Projects. Stage legend, a filterable portfolio grid, and separate sections for Phoenix Group, Infosys and Wipro. Images open in a lightbox. |
| `/clients` | [clients/page.js](src/app/clients/page.js) | Clients. Client grid with links to related project photographs, a scrolling logo marquee, a partnership/trust section and a CTA band. |
| `/contact` | [contact/page.js](src/app/contact/page.js) | Contact. The WhatsApp enquiry form, a panel with contact details for Vinod Kumar B (with copy-email and WhatsApp chat buttons) and an enquiry guide. |

Additional route files: [not-found.js](src/app/not-found.js) (404), [robots.js](src/app/robots.js) and [sitemap.js](src/app/sitemap.js).

> The "Impact" section on `/about` shows figures supplied from a company report (labelled in the UI as not live statistics). Update them in [Impact.jsx](src/components/sections/Impact.jsx) when new figures are available.

## Contact Form and WhatsApp

The form on `/contact` ([EnquiryForm.jsx](src/components/pages/EnquiryForm.jsx)) has no backend. **Send Enquiry on WhatsApp** validates the fields, builds a message and opens `https://wa.me/<number>?text=...` in a new tab. WhatsApp opens with the message filled in, and nothing is sent until the visitor presses send there. The values stay in the form afterwards.

| Field | Required | Rule |
|---|---|---|
| Full name | Yes | Not empty |
| Company name | No | |
| Email address | No | Valid format if entered |
| Phone number | Yes | 10 to 15 digits; `+`, spaces, hyphens, dots and brackets are allowed |
| Service interested in | Yes | One of the eight services, or "Something else" |
| Project location | No | |
| Project budget | No | |
| Project details | Yes | Not empty, up to 2,000 characters |

Empty optional fields are left out of the message. **Chat with us on WhatsApp**, in the contact panel ([ContactPanel.jsx](src/components/pages/ContactPanel.jsx)), opens a conversation with no pre-filled text.

The number and the link builder (`whatsappLink()`) are in [contact.js](src/data/contact.js).

## Technology Stack

Taken from [package.json](package.json):

| Category | Technology | Version |
|---|---|---|
| Framework | [Next.js](https://nextjs.org) (App Router) | 16.5.2 |
| UI library | [React](https://react.dev) / React DOM | 19.3.1 |
| Language | JavaScript (JSX, path alias `@/*` via [jsconfig.json](jsconfig.json)) | n/a |
| Styling | [Tailwind CSS](https://tailwindcss.com) with `@tailwindcss/turbopack` | 4.3.3 |
| Animation | [GSAP](https://gsap.com) incl. ScrollTrigger | ^3.15.1 |
| React + GSAP | [@gsap/react](https://www.npmjs.com/package/@gsap/react) (`useGSAP`) | ^2.1.2 |
| Smooth scroll | [Lenis](https://lenis.darkroom.engineering) | ^1.3.31 |
| Icons | [react-icons](https://react-icons.github.io/react-icons/) | ^5.7.0 |
| Compiler | `babel-plugin-react-compiler` (enabled via `reactCompiler: true` in [next.config.mjs](next.config.mjs)) | 1.0.0 |
| Linting | ESLint with `eslint-config-next` | ^10 / 16.5.2 |
| Fonts | Sora and Manrope via `next/font/google` | n/a |

TypeScript is not used.

## GSAP Animation Architecture

GSAP is configured once in [src/lib/gsap.js](src/lib/gsap.js), which registers `useGSAP` and `ScrollTrigger` on the client and re-exports `gsap`, `ScrollTrigger` and `useGSAP`. Components import from `@/lib/gsap` rather than from `gsap` directly.

**Shared building blocks**

- [src/lib/motion.js](src/lib/motion.js): motion tokens (`DUR`, `EASE`, `STAGGER`) so all animations share one rhythm.
- `MQ` in `src/lib/gsap.js`: media queries for desktop, mobile and reduced motion, used with `gsap.matchMedia()`.
- [src/components/animations/](src/components/animations): reusable animation components.

| Component | Behaviour |
|---|---|
| `SmoothScroll` | Starts Lenis and ties it to the GSAP ticker and `ScrollTrigger.update`. Resets scroll on route change (but respects hash links and back/forward navigation), and refreshes ScrollTrigger after fonts and page load. |
| `TextReveal` | Splits text into masked words and staggers them upward on scroll. Can also be driven by a parent timeline (`scroll={false}`). |
| `ScrollReveal` | Fade and slide-up reveal triggered on scroll. |
| `RevealGrid` | One batched `ScrollTrigger.batch` for a grid, revealing `.reveal` children in small staggered groups. Re-runs when its `deps` change (e.g. an active filter). |
| `ImageReveal` | Clip-path mask reveal with an inner scale-down, with optional parallax drift. |
| `ParallaxImage` | Scroll-scrubbed parallax for background images. |

**Where it is used**

- **Preloader** ([Preloader.jsx](src/components/common/Preloader.jsx)): shown once per browser session. It waits for the page and fonts (at most 6 seconds from navigation start), then lifts and releases the entrance animations through [preloader.js](src/lib/preloader.js).
- **Pinned horizontal project gallery** ([FeaturedProjects.jsx](src/components/sections/FeaturedProjects.jsx)): the section is pinned and vertical scroll (wheel or touch) scrubs the track sideways. Travel distance is measured from the real track width, uses `invalidateOnRefresh`, and a `ResizeObserver` triggers a refresh when the track size changes. A progress bar tracks the scroll.
- **Scroll-based storytelling**: [ProjectProcess.jsx](src/components/sections/ProjectProcess.jsx) highlights each step as it passes and fills a progress rail with scroll (no pinning). [Impact.jsx](src/components/sections/Impact.jsx) counts figures up on scroll.
- **Hero entrance** ([Hero.jsx](src/components/sections/Hero.jsx)): a timeline with an image scale-in and animated "louver" panels, followed by a single scrubbed scroll exit.
- **Image reveals and parallax**: `ImageReveal` and `ParallaxImage`, with parallax amplitude halved below 1024px.
- **Text stagger**: `TextReveal` for headings across pages.
- **Navbar and page transitions**: staggered navbar entrance, a services submenu height tween, and [template.js](src/app/template.js), which fades each new page in (opacity only, so pinned sections keep working).
- **Logo marquee** ([LogoMarquee.jsx](src/components/ui/LogoMarquee.jsx)): looping tween that slows on hover and has a pause button.

**React integration and cleanup**

- Animations are created inside `useGSAP` with a `scope` ref, so selectors are scoped to the component.
- Each component creates a `gsap.matchMedia()` instance and returns `mm.revert()` for cleanup. `RevealGrid` also uses `revertOnUpdate`.
- Manual resources are released on unmount: `FeaturedProjects` disconnects its `ResizeObserver`; `SmoothScroll` removes its ticker callback, destroys Lenis and removes event listeners.

**Responsive and reduced-motion behaviour**

- Animations run inside `(prefers-reduced-motion: no-preference)` media queries; with reduced motion, content is shown without animation.
- With reduced motion, Lenis is not started, the featured-projects gallery is not pinned and becomes a keyboard-focusable, horizontally scrollable region with scroll snapping, and the logo marquee is not animated.
- The `<noscript>` block in [layout.js](src/app/layout.js) keeps animated elements visible when JavaScript is off.

## UI/UX and Design System

Tokens are defined as CSS variables in [src/app/globals.css](src/app/globals.css) and exposed to Tailwind through `@theme inline`.

### Colour palette

| Role | Token | Value |
|---|---|---|
| Deep navy (dark surfaces) | `--dark` / `--dark-secondary` / `--dark-deep` | `#071626` / `#102a43` / `#040d17` |
| Royal blue (primary) | `--primary` / `--primary-dark` / `--primary-light` | `#073b8f` / `#06265d` / `#0875d1` |
| Green (accent) | `--accent` / `--accent-dark` | `#00a83a` / `#087a32` |
| Lime (highlight) | `--accent-light` | `#a8d900` |
| White and neutral grey | `--background`, `--secondary`, `--border`, `--muted` | `#ffffff`, `#f4f7fa`, `#e5eaf0`, `#566074` |
| Text | `--foreground` | `#101828` |

Text colours for dark and primary surfaces (`--on-dark`, `--on-dark-muted`, `--on-primary-soft`, `--on-primary-muted`) are chosen for readable contrast, as noted in the CSS comments.

### Typography

- **Sora** for headings and display text (`--font-display`).
- **Manrope** for body text and UI (`--font-body`).
- A fluid type scale of named roles (`t-hero`, `t-display`, `t-page`, `t-heading`, `t-subheading`, `t-body`, `t-small`, `t-label`, `--text-stat`) built with `clamp()`, with tight tracking on large headings.

### Design direction

The design follows a premium architectural editorial approach: large display type, generous whitespace, hairline rules, full-bleed photography, alternating light and deep-navy sections, and an asymmetrical, staggered project gallery. The louver-style hero reveal is a nod to building facades. Real project photography leads the layout.

Accessibility details present in the code include a skip link, focus-visible styles, `aria` labels on animated text, a keyboard-reachable gallery in reduced-motion mode, and form error summaries with `role="alert"`.

## Project Folder Structure

```text
bvp-infra/
├── AGENTS.md                      # Notes for AI coding agents (Next.js docs pointer)
├── IMAGE_AUDIT_REPORT.md          # Image inventory and WebP migration record
├── IMAGE_REQUIREMENTS.md          # Assets that should be replaced with better sources
├── README.md
├── eslint.config.mjs              # ESLint configuration
├── jsconfig.json                  # "@/*" path alias
├── next.config.mjs                # React Compiler + Tailwind Turbopack rule
├── package.json
├── package-lock.json
├── public/
│   ├── staffarc-logo.avif         # Developer credit logo (footer)
│   ├── logo/
│   │   ├── bvp-logo.webp          # BVP logo used in the navbar and footer
│   │   ├── bvp-logo.svg           # BVP logo used in the preloader
│   │   └── bvp-logo.png           # Brand master, not referenced by the site
│   └── images/
│       ├── hero/
│       │   └── bvp-infrastructure-hero.webp
│       ├── BVP/                   # BVP photographs (.webp), not tied to a named project
│       ├── BVP_client_logos/      # 11 client logos (.webp) + README.txt
│       └── BVP_projects/          # Project photographs by client
│           ├── IMAGE_INDEX.txt
│           ├── Infosys/           # BBSR MC Hall, CR7 TV Wall Unit, Mangalore VC Hall
│           ├── Phoenix Group/     # aVance, aVance 3D Design and Site Work, Equinox,
│           │                      # GF Restroom Renovation, Halcyon, IVY, Lithop
│           └── Wipro/             # GNDC SOC
└── src/
    ├── app/
    │   ├── layout.js              # Root layout: fonts, metadata, JSON-LD, Navbar/Footer, SmoothScroll
    │   ├── template.js            # Page fade-in on navigation
    │   ├── page.js                # Home (/)
    │   ├── about/page.js          # /about
    │   ├── services/page.js       # /services
    │   ├── projects/page.js       # /projects
    │   ├── clients/page.js        # /clients
    │   ├── contact/page.js        # /contact
    │   ├── not-found.js           # 404 page
    │   ├── robots.js              # robots.txt
    │   ├── sitemap.js             # sitemap.xml
    │   ├── globals.css            # Tailwind import, design tokens, type roles
    │   ├── icon.png               # Favicon
    │   ├── opengraph-image.jpg    # Open Graph share image
    │   └── twitter-image.jpg      # Twitter share image
    ├── components/
    │   ├── animations/            # SmoothScroll, TextReveal, ScrollReveal, RevealGrid,
    │   │                          # ImageReveal, ParallaxImage
    │   ├── common/                # Preloader, FloatingWhatsApp, DevelopedByStaffArc
    │   ├── layout/                # Navbar, Footer, PageHeader, CTABand, BackToTop
    │   ├── pages/                 # Page-specific sections: AboutHero, AboutSections,
    │   │                          # ClientsSections, ContactSections, ContactPanel,
    │   │                          # ContactHeroArt, EnquiryForm, PortfolioGrid,
    │   │                          # ProjectDetail, ProjectsSections, ServicesSections
    │   ├── sections/              # Homepage/shared sections: Hero, Philosophy, Services,
    │   │                          # FeaturedProjects, Clients, WhyBVP, ContactCTA,
    │   │                          # ProjectProcess, Impact
    │   └── ui/                    # Button, Logo, LogoMarquee, ProjectCard,
    │                              # SectionHeading (currently unused), StageBadge
    ├── data/
    │   ├── site.js                # Site name, nav links, routes
    │   ├── contact.js             # Verified contact details, WhatsApp link builder
    │   ├── services.js            # The eight service entries
    │   ├── clients.js             # Client names, logo paths and dimensions
    │   ├── projects.js            # Featured projects, portfolio entries, categories
    │   ├── project-images.js      # Generated list of project images (path, size, stage, label)
    │   └── bvp-photos.js          # BVP photograph paths and alt text
    └── lib/
        ├── gsap.js                # GSAP/ScrollTrigger/useGSAP registration, media queries
        ├── motion.js              # Duration, easing and stagger tokens
        ├── seo.js                 # pageMeta() helper for per-route metadata
        ├── preloader.js           # Signals entrance animations when the preloader lifts
        └── utils.js               # Shared helpers
```

Generated directories (`node_modules/`, `.next/`) are not shown.

## Image and Asset Management

All static assets live in [public/](public) and are served from the site root.

| Location | Contents |
|---|---|
| `public/images/BVP/` | 15 BVP photographs, registered with alt text in [bvp-photos.js](src/data/bvp-photos.js). Four are listed there but not currently displayed. |
| `public/images/BVP_projects/` | BVP site photographs and design renders, grouped by client then project (Infosys, Phoenix Group, Wipro). [IMAGE_INDEX.txt](public/images/BVP_projects/IMAGE_INDEX.txt) indexes them. |
| `public/images/BVP_client_logos/` | 11 client logos as WebP. See the folder's `README.txt` for provenance. |
| `public/images/hero/` | Homepage hero image (`bvp-infrastructure-hero.webp`). |
| `public/logo/` | BVP logo: `bvp-logo.webp` (navbar, footer), `bvp-logo.svg` (preloader) and `bvp-logo.png` (brand master, not referenced by the site). |
| `src/app/` | `icon.png`, `opengraph-image.jpg` and `twitter-image.jpg` (Next.js file-based metadata). |
| `public/staffarc-logo.avif` | Developer credit logo used in the footer. |

**Referencing public images.** Files in `public/` are referenced by an absolute path that omits `public`, and are usually rendered with `next/image`:

```jsx
import Image from "next/image";

<Image
  src="/images/hero/bvp-infrastructure-hero.webp"
  alt="Modern commercial building (illustrative image)"
  width={2560}
  height={1440}
/>
```

Project folder names contain spaces, so their URLs are percent-encoded (for example `/images/BVP_projects/Infosys/Infosys%20BBSR%20MC%20Hall/...`).

**Adding or changing images**

- Add photographs as WebP (quality about 82). `icon.png`, `opengraph-image.jpg` and `twitter-image.jpg` stay in PNG/JPEG because Next.js metadata files do not accept WebP for these.

- Project images are listed in [src/data/project-images.js](src/data/project-images.js), which records each file's path, pixel size, `stage` (`completed`, `progress`, `render` or `photo`, inferred from the file name) and label. Portfolio entries in [src/data/projects.js](src/data/projects.js) pull their images from it by folder. The file header says it was generated, so update it when files are added or removed.
- Client logos are registered in [src/data/clients.js](src/data/clients.js) with their real width and height so aspect ratios are preserved.
- [IMAGE_REQUIREMENTS.md](IMAGE_REQUIREMENTS.md) lists assets that need better source files (for example, the hero image is AI-generated and several logos need cleaner originals).
- The client logos were extracted from a reference image and are not official brand-kit files. Replace them with approved assets for formal use.

## Installation and Setup

**Prerequisites:** Node.js 20.9 or later, and npm.

```bash
git clone https://github.com/pavankrishtaiahveguru/bvp-infra.git
cd bvp-infra
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page reloads as you edit files.

## Environment Variables

The project needs **no environment variables to run locally**. Two optional variables are read in the source:

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_BVP_WHATSAPP_NUMBER` | Optional | Business WhatsApp number in international format, digits only. Defaults to `919392180518` ([contact.js](src/data/contact.js)). |
| `NEXT_PUBLIC_SITE_URL` | Optional (recommended in production) | The production origin, e.g. `https://your-domain`. Used for `metadataBase` (canonical and Open Graph URLs), the Organization JSON-LD `url`, `sitemap.xml` and the sitemap line in `robots.txt`. If unset, `metadataBase` falls back to `http://localhost:3000`, the sitemap is empty and `robots.txt` omits the sitemap line. |

Set them in a local `.env.local` file or in your hosting provider's settings. `.env*` files are git-ignored. No secrets, API keys or tokens are used.

```bash
# .env.local
NEXT_PUBLIC_BVP_WHATSAPP_NUMBER=919392180518
NEXT_PUBLIC_SITE_URL=https://your-domain
```

## Development Commands

Scripts defined in [package.json](package.json):

| Command | Description |
|---|---|
| `npm run dev` | Start the development server (`next dev`). |
| `npm run build` | Create a production build (`next build`). |
| `npm run start` | Serve the production build (`next start`). |
| `npm run lint` | Run ESLint (`eslint`). |

## Build and Production Deployment

```bash
npm run build
npm run start
```

1. Set `NEXT_PUBLIC_SITE_URL` to the production domain before building, because `NEXT_PUBLIC_*` values are inlined at build time.
2. Run `npm run build`, then `npm run start` to serve it (port 3000 by default).
3. The repository has no host-specific configuration. It can be deployed to any platform that supports Next.js, such as Vercel or a Node.js server. Note that `.vercel` is in `.gitignore`.

The contact form uses a `wa.me` link and needs no server-side service.

## SEO and Performance

**SEO**

- Root metadata in [layout.js](src/app/layout.js): title template (`%s | BVP Infra Projects`), description, keywords, Open Graph, Twitter card and robots directives, with `lang="en"` and `en_IN` locale.
- Per-route titles, descriptions, canonical paths, Open Graph and Twitter metadata via `pageMeta()` in [src/lib/seo.js](src/lib/seo.js).
- Shared `opengraph-image.jpg` and `twitter-image.jpg` share images.
- Organization JSON-LD (name, description, email, telephone and contact person).
- `robots.js` and `sitemap.js` (the six routes, populated when `NEXT_PUBLIC_SITE_URL` is set).
- The 404 page is marked `noindex`.

**Performance**

- `next/image` for images, with `sizes` hints, and `preload` or eager loading for above-the-fold images. Source images are WebP.
- `next/font` for Sora and Manrope with `display: swap`, self-hosted by Next.js.
- React Compiler enabled.
- Transform and opacity based animations, batched scroll triggers in grids, and `ScrollTrigger.refresh()` after fonts and images settle.
- The project photographs are mostly 300 to 900 px wide, as noted in [IMAGE_REQUIREMENTS.md](IMAGE_REQUIREMENTS.md).

## Responsive Design

- Mobile-first Tailwind utilities with `lg:` (1024px) as the main desktop breakpoint, plus fluid sizing through `clamp()` for type and the page gutter (`--gutter`).
- The pinned project gallery works with touch and wheel scrolling on all devices, and uses `svh`/`dvh` units and height-based media queries for short mobile viewports.
- Parallax amplitude is reduced below 1024px.
- Navigation includes a mobile menu and a services dropdown.
- Cards and images use sizes tuned per breakpoint (for example `w-[78vw]` on phones and `lg:w-[34vw]` on desktop).
- Reduced-motion users get static, scrollable layouts.

## Contact Information

**BVP Infra Projects**

| | |
|---|---|
| Contact person | Vinod Kumar B |
| Phone | [+91 9392180518](tel:+919392180518) |
| Email | [info@bvpinfra.co.in](mailto:info@bvpinfra.co.in) |

**Changing contact details:** [contact.js](src/data/contact.js) feeds the contact panel and form, but the phone number is also written out in the JSON-LD in [layout.js](src/app/layout.js) and in the page description in [contact/page.js](src/app/contact/page.js), which also repeats the name and email. Update all three. The WhatsApp number is separate (see [Environment Variables](#environment-variables)).

Repository: [github.com/pavankrishtaiahveguru/bvp-infra](https://github.com/pavankrishtaiahveguru/bvp-infra)

The site was developed by StaffArc.

## License

No license file is included in this repository, and `package.json` marks the package as `private`. Unless the owner states otherwise, the source code, BVP branding, photographs and client logos are proprietary to BVP Infra Projects and their respective owners, and all rights are reserved. Client logos remain the property of the named organisations.
