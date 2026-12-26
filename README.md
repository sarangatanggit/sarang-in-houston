# Sarang's website

Next.js, plain CSS, no database. Vercel deploys the `main` branch.

- `content/site.ts` holds nearly all the words, projects and links.
- `content/colors.ts` holds the print colors. `components/Print.tsx` draws the prints.
- `lib/seo.tsx` builds each page's title, social card and structured data. Social images are 1200 by 630 PNGs in `public/social`, plus `app/opengraph-image.png` for the home page. A new project needs one named after its slug.

```sh
npm install
npm run dev
```

Microsoft Clarity loads on the production deployment only.
