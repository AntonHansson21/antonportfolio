# Anton Hansson - Portfolio

Personal brand site. Next.js 15, Tailwind CSS v4, Framer Motion.

## Adding the logo

Drop your logo file at `public/logo.svg`. The nav and footer render it with
`filter: invert(1)` so a **black-on-transparent SVG** will appear white on the
dark background. The favicon at `public/favicon.svg` is a separate 32x32 file -
update it to match.

## Editing content

| What | File |
|---|---|
| Work experience | `data/work.ts` |
| Side projects | `data/side-projects.ts` |
| "Currently working on" indicator | `data/currently.ts` |
| Social links (LinkedIn, Dribbble, Read.cv) | `components/footer/Footer.tsx` - fill the `href` values in `socialLinks` |
| OG image | Replace `public/og-image.svg` with a 1200x630 PNG and update the path in `app/layout.tsx` |

## Running locally

```bash
npm run dev
```

Opens at http://localhost:3000.

## Deploying to Vercel

Push to GitHub, import the repo in Vercel. No extra config needed - it detects
Next.js automatically and uses the build command `next build`.

Set the production URL in `app/layout.tsx` (the `url` fields in `metadata` and
`personSchema`) once you have a domain.
