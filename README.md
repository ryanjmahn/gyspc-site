# GYSPC — Global Youth Science & Policy Competition

The official site for GYSPC, hosted by **IES (Interscholastic Ethics Society) × STEMise**.
It's a single long page built with Vite, React and TypeScript.

https://gyspc-site-finder.lovable.app

## Run it

```bash
npm install
npm run dev        # local dev server at http://localhost:5173
npm run build      # production build → dist/ (prerendered HTML)
npm run preview    # serve dist/ at http://localhost:4173
npm run lint       # ESLint
npm run format     # Prettier
```

---

## Editing content (no coding needed)

**Every word and date on the site lives in one file: [`src/content/site.ts`](src/content/site.ts).**
Open it in any text editor, change the text between the quotes, save, and redeploy.

### Anything that says `TBA`

`TBA` means "not announced yet". The site shows it as “To be announced”.
To publish the real value, replace `TBA` with text in quotes:

```ts
// before
{ label: 'Team size', value: TBA },
// after
{ label: 'Team size', value: '1–3 students' },
```

Empty lists work the same way. `prizes: []` shows “To be announced” until you add an item:

```ts
export const prizes: Prize[] = [{ title: 'Track winner', description: 'One per track.' }]
```

### Changing a date on the timeline

Find the milestone in `timeline` and edit its three date fields:

```ts
{
  id: 'reg-open',
  label: 'Registration opens',
  date: 'October 2026',     // what visitors read
  shortDate: 'Oct 2026',    // compact form (the finals one shows in the hero)
  startsOn: '2026-10-01',   // first day it applies (YYYY-MM-DD)
  endsOn: '2026-10-31',     // last day it applies  (YYYY-MM-DD)
},
```

The site works out each milestone's status from today's date. Past milestones turn grey, and the current one is tagged “Now” or “Next”. You never set that by hand.

For the **submission deadline** (currently `date: TBA`), set `date` and add `startsOn` / `endsOn`.
For the **exact finals date**, which stays hidden until it's set, change `detail: { label: 'exact date', value: TBA }` to the date.

### Opening registration

Set `registration.url` to the form link. The Register buttons become live links automatically.

```ts
export const registration = {
  url: 'https://forms.example.org/gyspc',
  ...
}
```

Set `contact.email` the same way. `contact.instagram` holds the handle and link used in the header, the closing panel and the footer.

### Judges

`judging.judges` starts empty, and the Judges block stays hidden until you add at least one entry:
`{ name: '…', affiliation: '…' }`.

### Other things you can edit in `site.ts`

- **The four-step strip in the Premise:** `premise.process`.

---

## Adding executive photos

1. Put each headshot in `public/team/`, e.g. `public/team/ryan-ahn.webp`. Square images around 480×480 work best.
2. In `site.ts` → `executives`, set that person's `photo: '/team/ryan-ahn.webp'`.

The current photos come from the IES Global Foundation leadership page and stemise.org/about.

Until a photo is set, a placeholder shows the person's initials. To add or reorder people or roles, edit the same list.
Each person has a `position` and `affiliation` (their title at their home organisation), plus `roles` (their GYSPC roles).
Each role takes an English title and an optional Korean one (`ko`).

---

## Swapping in logos

**GYSPC logo:** `public/logos/gyspc.jpg` is the Instagram profile picture (150×150, the largest Instagram serves publicly).
Replace it with the original artwork when you have it, then run `node scripts/og-image.mjs`.

**Host logos:**

1. Put the logo files in `public/logos/`. The IES seal is already there (`public/logos/ies.webp`, from ie-society.com).
2. In `site.ts`, set each host's `logo` to the file's path, e.g. `logo: '/logos/stemise.svg'`.

The logo shows beside the host's name (STEMise's mark is `public/logos/stemise.webp`, from stemise.org). Without a logo, the name shows on its own.

**Partner logos:** add entries to `partners.logos` (`{ name, src, href? }`). The logo grid appears in the Partners section once there's at least one.
The invitation text is in the same place. Its button goes to Instagram until `contact.email` is set.

---

## Deploying

**Vercel (recommended):** import the repo and pick the "Vite" framework preset.
The build command is `npm run build` and the output directory is `dist`. No other settings are needed.

**GitHub Pages:** add `base: '/<repo-name>/'` to `vite.config.ts`. Then change the absolute
`/fonts/…`, `/favicon.png`, `/og-image.png` paths in `index.html` and `src/styles/fonts.css` to include that base.

**After you have a domain:** social previews need an absolute image URL. In `index.html`, change
`<meta property="og:image" content="/og-image.png" />` to `https://your-domain/og-image.png`.

### Regenerating the social image and icon

`public/og-image.png`, `public/apple-touch-icon.png` and `public/favicon.png` are rendered from the logo and the hero headline.
If you change either, run:

```bash
node scripts/og-image.mjs
```

---

## How the site is put together

```
src/
  content/site.ts        all copy + types (the only file to edit for content)
  styles/tokens.css      colours, type scale, spacing
  styles/fonts.css       self-hosted fonts (public/fonts)
  styles/global.css      base styles, section panels
  components/            Nav, Footer, Globe, TrackDiagram, Button, …
  sections/              one file per section of the page
  illustrations/         landDots.ts, the globe's map data (Natural Earth, public domain)
  entry-server.tsx       build-time prerender entry
scripts/                 prerender (part of the build), social image and icons
```

**Design: STEM × humanities.** Neutral pages and rounded panels, with the logo's cobalt and red as the only brand colours.

| Element                            | Used for                                                                   |
| ---------------------------------- | -------------------------------------------------------------------------- |
| **Hanken Grotesk** (`--font-sans`) | the STEM voice: everything by default                                      |
| **Rufina** (`--font-serif`)        | the humanities voice: the “should” line, track questions, closing line     |
| `--cobalt`                         | the hero and register panels (`.panel-dark`)                               |
| `--red`                            | the logo's arrow, and what policy must address in each track diagram       |
| `--d-*` / `--c-*`                  | a deep panel and a light accent per track, set with `accent:` in `site.ts` |
| `--ies`, `--stemise`               | host names only                                                            |

Hosts are listed alphabetically: IES, then STEMise.

The globe turns on its own; drag it, or focus it and use ←/→. Visitors with _reduce motion_ turned on see everything still.
