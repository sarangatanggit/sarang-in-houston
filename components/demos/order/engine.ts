import { type Event, type Item, ITEMS, RAIN_LIFT } from "./items.ts";

/** Plain arithmetic, so the owner can follow every number. No AI in this file. */

export type Forecast = {
  /** Used in a normal week, after the event is counted in. */
  weekly: number;
  /** Everything next week needs, customer orders included. */
  need: number;
  order: number;
};

export function forecast(item: Item, event: Event, skipParty: boolean): Forecast {
  const weeks = item.used.filter((_, i) => !(skipParty && i === item.party));
  const average = weeks.reduce((sum, n) => sum + n, 0) / weeks.length;
  const lift = event === "game" ? item.gameLift : event === "rain" ? RAIN_LIFT : 0;
  const weekly = average * (1 + lift);
  const need = weekly + item.booked;
  // Rounding first keeps 12.000000001 from becoming 13.
  const steps = Math.ceil(Number(((need - item.onHand) / item.step).toFixed(6)));
  return { weekly, need, order: Math.max(0, steps) * item.step };
}

export type Decision = { id: string; order: number; changed: boolean };

export type OrderState = {
  phase: "event" | "item" | "result" | "done";
  event: Event;
  index: number;
  skipParty: boolean;
  /** What the owner changed the current number to. */
  draft: number | null;
  decisions: Decision[];
  alone: boolean;
};

export type OrderAction =
  | { type: "event"; event: Event }
  | { type: "change"; by: 1 | -1 }
  | { type: "skipParty" }
  | { type: "order" }
  | { type: "alone"; yes: boolean };

export const startOrder = (): OrderState => ({
  phase: "event",
  event: "none",
  index: 0,
  skipParty: false,
  draft: null,
  decisions: [],
  alone: false,
});

export function stepOrder(s: OrderState, action: OrderAction): OrderState {
  if (s.phase === "event") {
    return action.type === "event" ? { ...s, phase: "item", event: action.event } : s;
  }
  if (s.phase === "result") {
    if (action.type === "skipParty") return { ...s, skipParty: true };
    return action.type === "alone" ? { ...s, phase: "done", alone: action.yes } : s;
  }
  if (s.phase === "done") return s;

  const item = ITEMS[s.index];
  const suggested = forecast(item, s.event, s.skipParty).order;
  const current = s.draft ?? suggested;
  switch (action.type) {
    case "change":
      return { ...s, draft: Math.max(0, current + action.by * item.step) };
    case "skipParty":
      return item.party === undefined ? s : { ...s, skipParty: true, draft: null };
    case "order": {
      const decision = { id: item.id, order: current, changed: current !== suggested };
      const index = s.index + 1;
      return {
        ...s,
        index,
        draft: null,
        decisions: [...s.decisions, decision],
        phase: index === ITEMS.length ? "result" : "item",
      };
    }
    default:
      return s;
  }
}

export type Outcome = { item: Item; order: number; left: number; short: number };

export function outcome(item: Item, order: number, event: Event): Outcome {
  const gap = item.onHand + order - item.actual[event];
  return { item, order, left: Math.max(0, gap), short: Math.max(0, -gap) };
}

/** Close enough: nothing ran out, and little was left over. */
export const isGood = ({ item, left, short }: Outcome, event: Event) =>
  short === 0 && left <= Math.max(1, item.actual[event] * 0.1);

export function results(s: OrderState) {
  const yours = s.decisions.map((d, i) => outcome(ITEMS[i], d.order, s.event));
  const repeat = ITEMS.map((item) => outcome(item, item.used[item.used.length - 1], s.event));
  const total = (list: Outcome[]) => ({
    wasted: list.reduce((sum, o) => sum + o.left * o.item.price, 0),
    ranOut: list.filter((o) => o.short > 0).length,
  });
  return {
    yours,
    totals: { yours: total(yours), repeat: total(repeat) },
    /** Items the owner left alone and the forecast got right. */
    earned: yours.filter((o, i) => !s.decisions[i].changed && isGood(o, s.event)),
  };
}
