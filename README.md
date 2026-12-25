# Rahardian Dewa Bimantara - Portfolio

Personal portfolio for Rahardian Dewa Bimantara, a Senior Software Engineer working on
backend systems, transaction flows and APIs, with a parallel focus on applied AI and
automated systems. The site uses one editorial direction, **Engineering Dossier**: calm,
recruiter-scannable files that state the constraint, the decision, the system and the
outcome.

Availability is open to all full-time software engineering roles, remote or onsite, including
international roles. Freelance work is also welcome.

Live site: [tanardi94.vercel.app](https://tanardi94.vercel.app)

## Stack

- Next.js 15 (App Router) and React 19
- TypeScript
- Tailwind CSS 3.4
- Framer Motion 12 (route transition only)
- `next/font` for Archivo and IBM Plex Mono

No additional animation or UI libraries are used.

## Design

| Token | Light | Dark |
| --- | --- | --- |
| Paper | `#F4F4F1` | `#0F1216` |
| Paper deep | `#E7E8E3` | `#171B21` |
| Ink | `#101216` | `#F2F1EC` |
| Muted | `#4D535A` | `#A6ADB7` |
| Line | `#D0D2CD` | `#2C323A` |
| Accent | `#2447FF` | `#5F7DFF` |
| Accent ink | `#1D3BD7` | `#9DB3FF` |
| Accent bright | `#8CA0FF` | `#B7C6FF` |
| Panel | `#101216` | `#07090C` |
| On panel | `#F4F4F1` | `#F4F3EE` |
| On panel muted | `#A7ADB6` | `#A6ADB7` |

Small accent text uses the accent-ink value; accent-bright is reserved for text and fills on
dark panels. Tailwind reads colours from RGB channel variables, so opacity modifiers such as
`bg-panel/70` work as expected.

### Appearance: Light / Dark / System

- A three-way control switches between **Light**, **Dark** and **System**. System is the
  default and follows `prefers-color-scheme` live.
- The compact icon control sits in the header from 1024px up; below that the same control
  with text labels sits in the footer, so exactly one is visible per viewport.
- The choice is stored in `localStorage` (`rd-portfolio-theme`) as `light`, `dark` or
  `system`. With System, nothing is stored until the visitor picks a mode.
- An inline script in `<head>` applies the resolved theme to `<html data-theme>` and
  `color-scheme` before first paint, so dark visitors never see a light flash.
  `ThemeProvider` (`app/components/ThemeProvider.tsx`) owns the React state and reacts to
  system changes; `ThemeToggle` (`app/components/ThemeToggle.tsx`) renders the control.
- Both palettes are checked against WCAG AA contrast and axe rules, and all motion respects
  `prefers-reduced-motion`.

### Header identity

The header keeps the name and role prominent: monogram, full name in bold (clamp `1.2rem`
to `1.42rem`), and a highlighted role chip reading **Senior Software Engineer | Backend**
in the accent colour. It is a single row from 768px up and a compact two-row bar on mobile
(identity, then navigation with the CV link and, from 1024px, the appearance control).
`--header-h` exposes its height to anchor scrolling.

## Pages

- `/` - hero and cover sheet, selected work grouped by role, capabilities, contact CTA
- `/about` - profile, experience (IDN case files grouped under one role), selected projects,
  education, certifications, languages
- `/work/top-up`, `/work/saweria`, `/work/web-publishers`, `/work/jagel` - case files
- 404 - designed not-found page
- `/sitemap.xml`, `/robots.txt`, `/icon.svg`, `/og-image.png`

Case files `01` (Game top-up & vouchers), `02` (Saweria: donations, APIs & production) and
`03` (Web publishers: CMS, community & AI) belong to the same IDN role beginning August
2022; file `04` belongs to Jagel. The home page and About page group the IDN files under
one role block so the period and title appear once, and each case page links to its sibling
files.

The applied AI work lives in file `03`: AI tools for generating and summarizing articles
for IDN's web publisher brands (IDN Times, Popbela, Popmama and Fortune), alongside CMS,
community and website development for those brands. AI and automation are also highlighted
in the home hero, capabilities and stack list, and in the About profile.

## Project structure

```text
app/
  data/site.ts                    Single source of truth for all copy and case study content
  components/
    Header.tsx                    Sticky header with identity, navigation, CV link, theme toggle
    Footer.tsx                    Footer links and mobile appearance control
    HomeView.tsx                  Home page
    AboutView.tsx                 About page
    WorkView.tsx                  Case file template
    NotFoundView.tsx              404 page
    ContactCta.tsx                Contact call to action
    ThemeProvider.tsx             Theme preference state, storage and system listener
    ThemeToggle.tsx               Light / Dark / System segmented control
    SmoothAnchors.tsx             Header-offset anchor scrolling
  about/page.tsx                  About route metadata
  work/[slug]/page.tsx            Statically generated case files
  globals.css                     Tokens (light + dark), utilities, theme control, reduced-motion
  layout.tsx                      Fonts, metadata, JSON-LD, theme script, provider, header, footer
  not-found.tsx                   404 route
  page.tsx                        Home route metadata
  sitemap.ts                      Sitemap
  robots.ts                       Robots rules
  template.tsx                    Route transition line
public/
  Rahardian_Dewa_Bimantara_Backend.pdf   Downloadable CV
  og-image.png                            1200x630 Open Graph image
```

## Editing content

All copy lives in `app/data/site.ts`:

- `site` - contact details, role, CV path, social links and default description
- `nav` - header links
- `works` - case file content: summary, context, ownership list, optional `flow` (top-up) or
  `modules` (Saweria, web publishers, Jagel), outcome, `stack` (or `focus` when a file has
  no CV-backed stack list), SEO fields and the `dossier` (constraint / decision) pair
- `workGroups` - groups case files under one role block by company
- `capabilities`, `stackGroups` - home page practice section
- `experience`, `earlierExperience` - About page track record, with `files` linking a role
  to its case files
- `selectedProjects`, `education`, `certifications`

Content is limited to facts on the latest CV
(`public/Rahardian_Dewa_Bimantara_Backend.pdf`) plus details Rahardian supplied directly:
the IDN web publisher brands (IDN Times, Popbela, Popmama, Fortune), their CMS, community
and website work, that the AI article generation and summarization tools came from that
web publisher side, and the current availability. Case flows and modules describe the
scope conceptually; they do not claim providers, infrastructure choices or numbers beyond
those sources.

## Commands

```bash
npm install
npm run dev      # local development
npm run lint     # lint
npm run build    # production build
npm run start    # serve the production build
```

## Deployment

The site is a static Next.js build and deploys on Vercel with the default Next.js preset.
Set the production domain in `site.url` (`app/data/site.ts`) if it changes, since canonical
URLs, Open Graph URLs, JSON-LD and the sitemap all read from it.
