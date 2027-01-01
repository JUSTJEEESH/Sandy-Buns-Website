# Sandy Buns Bakery & Cafe Website

Production website for Sandy Buns Bakery & Cafe in West End, Roatán, Honduras.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Hosting:** Netlify
- **Fonts:** Caprasimo + Figtree, self-hosted through `next/font`

## Pages

- `/` Home
- `/menu` Full menu with section jumps and search
- `/about` Tim and Shantel's story
- `/visit` Map, hours, contact, FAQ
- `/breakfast-roatan`, `/cinnamon-buns-roatan`, `/burgers-brisket-roatan`, `/roatan-cruise-day-food` Search guides, from `src/lib/guides.ts`
- `/es` Spanish home page (its dishes and prices are in `src/app/es/page.tsx`)

`/gallery` redirects to `/menu` until there are real photos.

## Common edits

| To change | Edit |
| --- | --- |
| Hours, phone, WhatsApp, social links | `src/lib/siteConfig.ts` |
| Closed on Saturdays | Set `openSaturdays` to `false` in `src/lib/siteConfig.ts` |
| Menu items and prices | `src/lib/menuData.ts` |
| Reviews and scores | `src/lib/reviews.ts` (exact quotes only) |
| FAQ | `src/lib/faqData.ts` |
| Search guides | `src/lib/guides.ts` |
| Google and Bing verification codes | `verification` in `src/lib/siteConfig.ts` |

To replace a dish illustration with a photo, put the file in `public/images/` and add
`photo: "/images/your-photo.jpg"` to that dish in `popularPicks` (`src/lib/menuData.ts`).

All illustrations are code, in `src/components/art.tsx`.

## Getting found

See [docs/GET-FOUND.md](docs/GET-FOUND.md) for the domain, Google and Bing steps. Every push to `main`
tells Bing and other IndexNow engines about the site (`.github/workflows/indexnow.yml`).

## Easter eggs

- Tap the bun on the home page, more than once
- Tap the armadillo floating above the footer
- Search the menu for brisket, howdy, gig em, longhorn, beaver, beans or cowboy
- Visit a page that does not exist

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Generates static pages and sitemap.

## Deployment

Deploys automatically to Netlify on push. See `netlify.toml` for config.
