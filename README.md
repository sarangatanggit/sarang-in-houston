# Sarang Patel

[![Sarang's website](app/opengraph-image.png)](https://meetsarang.com)

I'm a product manager in Houston. I build AI helpers that do the paperwork, and check with a person before anything important happens.

This is the code for my website, **[meetsarang.com](https://meetsarang.com)**.

## About me

I've been building products for more than 15 years, at CSID (identity theft protection, now part of Experian), Hello Alice (tools and capital for small businesses), Scout (fintech for sports) and Charles Schwab. At Scout I helped get more than $25 million to student athletes, and nudged the people around me to adopt AI. These days I'm helping large companies outside of tech change how they work with AI.

Off the clock it's Montrose, the Tex-Mex spots I've been going to since I was a kid, and the Rockets, Texans and Astros, in whatever order the season allows.

[Book a call](https://book.vimcal.com/p/sarangpatel/30mins) or find me on [LinkedIn](https://www.linkedin.com/in/sarangpatel1/).

## What's on the site

My projects hang like a gallery wall, and my name is chopped up after Houston's own DJ Screw.

**Things I've built**

- [An invoice from one sentence](https://meetsarang.com/work/invoices): ten minutes of typing, now under one.
- [A stack of contracts, sorted](https://meetsarang.com/work/contracts): days of reading, now a few hours.
- [Every food request, read](https://meetsarang.com/work/food-bank): a prototype for the Montgomery County Food Bank, built by our team of four at a Houston hackathon.
- One place to look: an early AI helper that pulls a research team's scattered test results together. In progress.

**Something to try**

[Run a pretend taqueria](https://meetsarang.com/demo). Pay the bills, plan the food orders, and decide what the AI can do alone. It works in English, Spanish and Vietnamese. The restaurant is made up, and no AI model is connected yet: the AI's answers are written in ahead of time.

**The idea behind all of it**

Trust it a little at a time. At first the AI drafts and you check every one. Once it's earned it, it does the work and you tap OK. After that, it handles the routine and you get the odd ones.

**Just for fun**

[Word Ball](https://wordball.vercel.app/), a daily sports word puzzle. [Thirteen](https://ti-n-l-n-online.vercel.app/), the Vietnamese card game Tiến Lên. [Harris County](https://harris-county.vercel.app/), the county website, if it were built for the people who live here.

## How it's made

Next.js and plain CSS, with no database. Vercel deploys the `main` branch.

You need Node 22 or newer.

```sh
npm install
npm run dev        # run it locally
npm test           # check the demos' rules
npm run typecheck
```

- `content/site.ts` holds most of the words, projects and links. "About me" is in `app/page.tsx`.
- `content/colors.ts` holds the print colors. `components/Print.tsx` draws the prints.
- `components/demos` holds the two taqueria demos, with [their own README](components/demos/README.md).
- `lib/seo.tsx` builds each page's title, social card and structured data.
- Social images are 1200 by 630 PNGs in `public/social`, plus `app/opengraph-image.png` for the home page. A new project needs one named after its slug.

Microsoft Clarity, which shows how visitors use the site, loads on the live site only.
