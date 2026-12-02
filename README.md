# Peace Initiative Bhutan Website

A responsive frontend for Peace Initiative Bhutan, built with React, TypeScript, Tailwind CSS, and a Next.js-compatible application structure.

The homepage presents PIB’s story through six connected chapters. Supporting pages explain the organization, its approach to reconciliation, ways to participate, and verified contact information.

## Features

- Six-chapter documentary-style homepage
- Responsive desktop and mobile navigation
- Short, muted, looping cultural video in the homepage hero
- Reduced-motion and static-image fallbacks
- Accessible dialogs, forms, focus states, and keyboard navigation
- Demo-only contact, newsletter, membership, volunteer, partnership, and donation interfaces
- Local typed content with no CMS or database requirement
- Responsive images and locally hosted media

## Requirements

Install the following before running the project:

- Node.js 22.13 or newer
- npm
- Google Chrome for the configured end-to-end tests

Confirm the installed versions:

```bash
node --version
npm --version
```

## Local Setup

### 1. Open the project directory

```bash
cd pib-site
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL shown in the terminal, normally:

```text
http://127.0.0.1:5173
```

The development server supports automatic page refresh while files are edited.

## Production Build Locally

Create an optimized production build:

```bash
npm run build
```

Run the generated build locally:

```bash
npm run start
```

Open the URL printed by the start command.

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the optimized production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Check the codebase with ESLint |
| `npm run typecheck` | Check TypeScript types without generating files |
| `npm test` | Run component and validation tests |
| `npm run test:e2e` | Run desktop and mobile browser tests |

## Recommended Validation

Before sharing or releasing a change, run:

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

The end-to-end tests start the development server automatically. They verify all routes, desktop and mobile navigation, demo form behavior, the hero video fallback, and reduced-motion behavior.

## Project Structure

```text
app/                  Pages, layouts, metadata, sitemap, and global styles
components/
  forms/              Demo forms and dialogs
  layout/             Header, footer, navigation, and brand components
  sections/           Shared page sections
  story/              Homepage story, map, roadmap, and video components
  ui/                 Reusable interface components
content/               Organization, story, people, roadmap, and media data
lib/                   Validation schemas and shared utilities
public/
  images/              Optimized local images
  videos/              Optimized local video clips
tests/                 Unit and end-to-end tests
```

## Editing Content

Most website copy is stored in typed content files:

| Content | File |
| --- | --- |
| Organization details, navigation, values, and membership information | `content/site.ts` |
| Homepage chapters and historical timeline | `content/story.ts` |
| Leadership groups and biographies | `content/people.ts` |
| Seven-step reconciliation roadmap | `content/roadmap.ts` |
| Image and video sources and licenses | `content/media-credits.ts` |

Keep organizational and historical claims supported by an approved source. Do not add unverified programs, partners, statistics, country locations, legal claims, or tax-deductibility wording.

## Adding Images or Video

1. Place optimized images in `public/images` and videos in `public/videos`.
2. Prefer WebP or AVIF for images and WebM for short background videos.
3. Add the creator, source, license, and description to `content/media-credits.ts`.
4. Update `MEDIA_CREDITS.md` with the same licensing information.
5. Add visible attribution or a caption where required by the license.
6. Test the asset on desktop, mobile, reduced-motion mode, and slow connections.

Do not use historical imagery unless its authenticity and reuse rights are verified.

## Demo Forms and Privacy

All forms are intentionally non-operational demonstrations. They:

- perform client-side validation only;
- do not send network requests;
- do not save entries in browser storage;
- do not set cookies or use analytics; and
- never request payment credentials.

Valid submissions display an accessible demonstration message and clear the entered values.

## Troubleshooting

### Dependencies fail to install

Confirm that Node.js 22.13 or newer is active, then run:

```bash
npm install
```

### The development port is already in use

Stop the process using the printed port, then restart:

```bash
npm run dev
```

### Browser tests cannot find Chrome

Install Google Chrome or update `playwright.config.ts` to use an available Playwright browser.

### A production build behaves differently from development

Rebuild and run the generated output locally:

```bash
npm run build
npm run start
```
