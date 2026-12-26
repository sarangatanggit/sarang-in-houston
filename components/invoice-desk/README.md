# Invoice desk demo

An interactive demo of an agent that earns autonomy. The visitor plays the owner of a made-up
taqueria and works through ten supplier bills.

- `bills.ts`: the sample bills. Order matters, because the story builds.
- `engine.ts`: checks, limits and trust rules. No React and no network.
- `text.ts`: every word in English, Spanish and Vietnamese. To add a language, add it here and to the
  items and notes in `bills.ts`.
- `useReadAloud.ts`: reads each question with the voices on the visitor's device.
- `InvoiceDesk.tsx`: the interactive part. `HowItWorks.tsx`: the layer for AI PMs.
- `invoice-desk.css`: scoped to `.invoice-desk` and `.desk-how`.

It needs only React, and it makes no network calls. Run the tests with `npm test`.

## Adding it to a page

```tsx
import { HowItWorks, InvoiceDesk } from "@/components/invoice-desk";
```

Both take a `lang` prop. `InvoiceDesk` has `en`, `es` and `vi`. `HowItWorks` has `en` and `es`. The page
owns the language switch, and the desk keeps the visitor's place across languages in sessionStorage.

It uses the site's font, `--ink`, `--soft` and `--steel`. The handwritten slip uses `--desk-hand-font`,
which `app/demo/page.tsx` sets to Caveat. The component includes the h1 and says that the
business is made up.

## Not built yet

No AI model is connected. The delivery slip readings are written into `bills.ts` and the supplier
messages are templates in `InvoiceDesk.tsx`. A live version would replace those two steps and leave
`engine.ts` in charge of the money.
