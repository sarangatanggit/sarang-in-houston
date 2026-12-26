# Sarang's website

Next.js, plain CSS, no database. Deploys to Vercel with default settings.

- `content/site.ts` holds nearly all the words, projects and links.
- `lib/tiles.ts` lays the tile sign. To add a word, put it in `components/TileSign.tsx`; new letters go in `GLYPHS`.

```sh
npm install
npm run dev
```

Microsoft Clarity loads on the production deployment only.
