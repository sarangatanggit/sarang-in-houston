import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { type PlanAction, planAll, planItem, startPlan, stepPlan } from "./engine.ts";
import { ITEMS } from "./items.ts";

const item = (id: string) => ITEMS.find((i) => i.id === id)!;
const run = (...actions: PlanAction[]) => actions.reduce(stepPlan, startPlan());
const change = (id: string, by: 1 | -1): PlanAction => ({ type: "change", id, by });
const first = (id: string, s = startPlan()) => planItem(item(id), s).orders[0];

describe("when to order", () => {
  test("is the day it runs out, minus delivery time", () => {
    const plan = planItem(item("brisket"), startPlan());
    assert.equal(plan.runsOut, 2);
    assert.equal(plan.orders[0].day, 0);
    assert.equal(plan.orders[0].arrives, 2);
  });
  test("a game brings the cola order forward a day", () => {
    assert.equal(first("cola").day, 1);
    assert.equal(first("cola", run({ type: "toggle", what: "game" })).day, 2);
  });
});

describe("how much to order", () => {
  test("covers every day in every setting, with less than one step to spare", () => {
    for (const period of [7, 14] as const)
      for (const game of [true, false])
        for (const rain of [true, false])
          for (const countParty of [true, false]) {
            const s = { ...startPlan(), period, game, rain, countParty };
            for (const plan of planAll(s).items) {
              assert.ok(
                plan.days.every((d) => d.short === 0),
                plan.item.id,
              );
              assert.equal(plan.tooMuch, false);
              const need = plan.days.reduce((n, d) => n + d.need, 0);
              const got = plan.orders.reduce((n, o) => n + o.amount, plan.item.onHand);
              assert.ok(got - need < plan.item.step, plan.item.id);
            }
          }
  });
  test("a party week raises it only if the owner counts it", () => {
    const counted = run({ type: "toggle", what: "countParty" });
    assert.ok(first("tortillas", counted).amount > first("tortillas").amount);
  });
  test("food that spoils is split into more orders over two weeks", () => {
    const s = run({ type: "period", period: 14 });
    assert.equal(planItem(item("avocados"), s).orders.length, 3);
    assert.equal(planItem(item("cola"), s).orders.length, 1);
  });
});

describe("the owner's changes", () => {
  test("too little shows which days run short or adds a later order", () => {
    const less = run(...Array.from({ length: 30 }, () => change("brisket", -1)));
    const plan = planItem(item("brisket"), less);
    assert.equal(plan.orders[0].amount, 5);
    assert.ok(plan.orders.length > 1);
  });
  test("too much is flagged for food that spoils", () => {
    const more = run(...Array.from({ length: 4 }, () => change("avocados", 1)));
    assert.equal(planItem(item("avocados"), more).tooMuch, true);
  });
  test("approving fixes today's amounts until it is undone", () => {
    const s = run({ type: "approve" });
    assert.deepEqual([...s.approved].sort(), ["brisket", "limes"]);
    assert.equal(stepPlan(s, change("brisket", 1)), s);
    const twoWeeks = stepPlan(s, { type: "period", period: 14 });
    assert.equal(first("limes", twoWeeks).amount, first("limes", s).amount);
    assert.deepEqual(stepPlan(s, { type: "undoApprove" }).approved, []);
  });
});
