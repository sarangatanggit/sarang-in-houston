# Invoice desk demo

An interactive demo of an agent that earns autonomy. The visitor plays the owner of a made-up
taqueria and works through ten supplier bills.

- `bills.ts`: the sample bills. Order matters, because the story builds.
- `engine.ts`: checks, limits and trust rules. No React and no network.
- `InvoiceDesk.tsx`: the interactive part. `HowItWorks.tsx`: the layer for AI PMs.
- `invoice-desk.css`: scoped to `.invoice-desk` and `.desk-how`.

It needs only React, and it makes no network calls. Run the tests with `bun test src/components/invoice-desk`.

## Adding it to a page

```tsx
import { HowItWorks, InvoiceDesk } from "@/components/invoice-desk";
```

Text inherits the page's font. To match the site, set `--desk-blue`, `--desk-ink`, `--desk-red`,
`--desk-tile-font`, `--desk-print-font` and `--desk-hand-font` on a parent. The preview uses
Archivo Narrow 700, Courier Prime 400 and 700, and Caveat 600, all from Google Fonts. The page
supplies its own h1 and says that the business is made up.

## Not built yet

No AI model is connected. The delivery slip readings are written into `bills.ts` and the supplier
messages are templates in `InvoiceDesk.tsx`. A live version would replace those two steps and leave
`engine.ts` in charge of the money.
