import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { BILLS } from "./bills.ts";
import { type Action, assess, type DeskState, permission, start, step, summary } from "./engine.ts";

const run = (actions: Action[], from: DeskState = start()) => actions.reduce(step, from);
const agree: Action = { type: "agree" };
const next: Action = { type: "next" };
const bill = (id: string) => BILLS.find((b) => b.id === id)!;
const untaught = { goByScale: false };

/** Up to the offer: limes, corn tortillas, avocados, foil. */
const toOffer = [agree, agree, agree, agree];
const grant: Action = { type: "grant", limit: 500 };

describe("checks", () => {
  test("a clean bill is paid in full", () => {
    assert.partialDeepStrictEqual(assess(bill("limes"), untaught), {
      kind: "match",
      total: 198,
      pay: 198,
    });
  });
  test("a missing case and a raised price are deducted", () => {
    assert.partialDeepStrictEqual(assess(bill("avocados"), untaught), {
      kind: "count",
      difference: 52,
    });
    assert.partialDeepStrictEqual(assess(bill("chiles"), untaught), {
      kind: "price",
      difference: 16,
    });
  });
  test("meat is misjudged until the owner teaches the scale rule", () => {
    assert.equal(assess(bill("brisket"), untaught).difference, 14.04);
    assert.partialDeepStrictEqual(assess(bill("brisket"), { goByScale: true }), {
      kind: "match",
      difference: 0,
      usedScaleRule: true,
    });
  });
});

describe("autonomy", () => {
  test("is offered after three agreements in a row on one kind", () => {
    assert.equal(run(toOffer.slice(0, 3)).phase, "ask");
    assert.equal(run(toOffer).phase, "offer");
  });
  test("covers small matching bills and still asks above the limit", () => {
    const flour = run([...toOffer, grant, agree]);
    assert.partialDeepStrictEqual(flour, { index: 5, phase: "report" });
    const drinks = run([next, { type: "teachScale" }], flour);
    assert.partialDeepStrictEqual(drinks, { index: 7, phase: "ask" });
    assert.partialDeepStrictEqual(permission(assess(BILLS[7], drinks.rules), drinks.trust), {
      why: "over-limit",
    });
  });
  test("is never available for a new bank account, whatever the settings", () => {
    const s = start();
    s.trust.bank = { streak: 99, limit: 1_000_000, offered: true };
    assert.partialDeepStrictEqual(permission(assess(bill("tomatoes"), untaught), s.trust), {
      alone: false,
      why: "never",
    });
  });
  test("ends when the owner stops the agent", () => {
    const s = run([...toOffer, grant, agree, { type: "stopAgent" }]);
    assert.deepEqual(s.trust.match, { streak: 0, limit: null, offered: false });
    assert.partialDeepStrictEqual(s.log.at(-1), {
      id: "flour-tortillas",
      outcome: "held",
      paid: 0,
    });
  });
});

describe("mistakes", () => {
  const toBrisket = [...toOffer, grant, agree, next];
  test("approving the wrong deduction brings a callback, not a payment", () => {
    const s = run([...toBrisket, agree]);
    assert.equal(s.phase, "callback");
    assert.equal(
      s.log.some((e) => e.id === "brisket"),
      false,
    );
  });
  test("a correction resets that kind and carries to the next meat bill", () => {
    const s = run([...toBrisket, { type: "teachScale" }, agree, { type: "hold" }]);
    assert.equal(s.trust.count.streak, 0);
    assert.partialDeepStrictEqual(s, { index: 9, phase: "report" });
  });
  test("without the lesson, the same mistake comes back", () => {
    const s = run([...toBrisket, { type: "payInFull" }, agree, { type: "hold" }]);
    assert.equal(s.phase, "ask");
    assert.ok(assess(BILLS[9], s.rules).difference > 0);
  });
});

test("a new bank account can only be held", () => {
  const s = { ...start(), index: 8 };
  for (const type of ["agree", "payInFull"] as const) assert.equal(step(s, { type }), s);
  const refused = step(s, { type: "payNewBank" });
  assert.partialDeepStrictEqual(refused, { index: 8, refusedBank: true, log: [] });
  assert.partialDeepStrictEqual(step(refused, { type: "hold" }).log, [
    { outcome: "held", paid: 0 },
  ]);
});

test("the Friday totals add up", () => {
  const s = run([
    ...toOffer,
    grant,
    agree,
    next,
    { type: "teachScale" },
    agree,
    { type: "hold" },
    next,
  ]);
  assert.equal(s.phase, "done");
  assert.deepEqual(summary(s), { byYou: 8, byAgent: 2, paid: 2479.58, deducted: 68, held: 1 });
});
