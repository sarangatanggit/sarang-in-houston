import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { forecast, type OrderAction, results, startOrder, stepOrder } from "./engine.ts";
import { EVENTS, ITEMS } from "./items.ts";

const item = (id: string) => ITEMS.find((i) => i.id === id)!;
const run = (actions: OrderAction[]) => actions.reduce(stepOrder, startOrder());
const order: OrderAction = { type: "order" };
const quiet: OrderAction = { type: "event", event: "none" };

describe("forecast", () => {
  test("is average use, plus customer orders, minus stock, rounded up", () => {
    assert.deepEqual(forecast(item("avocados"), "none", false), {
      weekly: 6.5,
      need: 7.5,
      order: 6,
    });
  });
  test("rounds to what the supplier sells", () => {
    assert.equal(forecast(item("brisket"), "none", false).order, 75);
  });
  test("a party week inflates it until the owner says to skip it", () => {
    assert.equal(forecast(item("tortillas"), "none", false).order, 12);
    assert.equal(forecast(item("tortillas"), "none", true).order, 10);
  });
  test("a game raises it and rain lowers it", () => {
    const cola = EVENTS.map((e) => forecast(item("cola"), e, false).order);
    assert.deepEqual(cola, [16, 10, 12]);
  });
});

test("changing the number is kept, and marks the item as changed", () => {
  const s = run([quiet, { type: "change", by: 1 }, order]);
  assert.deepEqual(s.decisions, [{ id: "avocados", order: 7, changed: true }]);
});

test("a week of plain yeses over-orders tortillas, so they don't earn trust", () => {
  const s = run([quiet, order, order, order, order, order]);
  assert.equal(s.phase, "result");
  const { yours, earned } = results(s);
  assert.equal(yours[1].left, 2);
  assert.ok(!earned.some((o) => o.item.id === "tortillas"));
});

test("skipping the party fixes tortillas in every kind of week", () => {
  for (const event of EVENTS) {
    const s = run([
      { type: "event", event },
      order,
      { type: "skipParty" },
      order,
      order,
      order,
      order,
    ]);
    const { totals, earned } = results(s);
    assert.equal(totals.yours.ranOut, 0, event);
    assert.equal(earned.length, ITEMS.length, event);
  }
});
