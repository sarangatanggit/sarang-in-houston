# Demos

Two interactive demos on one page, for a made-up taqueria. `Demos` is the only export. It holds the
tabs and the language toggle. `#order` opens the second demo, and `?lang=es` opens in Spanish.

- `bills/`: ten supplier bills. The agent earns the right to pay some of them alone.
- `order/`: a dashboard of what food to order, how much and by when, for one or two weeks. The owner
  can change any amount, and approves each order.

In each folder, `engine.ts` holds the rules and math with no React, `text.ts` holds every word in
English, Spanish and Vietnamese, and the sample data sits in its own file. Run `npm test` for the
rules. `useReadAloud.ts` uses the voices on the visitor's device.

They use the site's font, `--ink`, `--soft` and `--steel`. Handwriting uses `--desk-hand-font`, which
`app/demo/page.tsx` sets to Caveat.

## Not built yet

No AI model is connected. The readings of notes, bills and sales are written into the data files. A
live version would replace those readings and leave the engines in charge of the numbers.
