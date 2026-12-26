import { GAME_DAY, type Item, ITEMS, RAIN_DAYS, RAIN_LIFT, WEEK } from "./items.ts";

/** Plain arithmetic, so the owner can follow every number. No AI in this file. */

export type Period = 7 | 14;

export type PlanState = {
  period: Period;
  game: boolean;
  rain: boolean;
  /** Count weeks with a one-time party as normal weeks. */
  countParty: boolean;
  /** Amounts the owner set for an item's first order. */
  amounts: Record<string, number>;
  /** Items in today's order, once the owner approved it. */
  approved: string[];
};

export type PlanAction =
  | { type: "period"; period: Period }
  | { type: "toggle"; what: "game" | "rain" | "countParty" }
  | { type: "change"; id: string; by: 1 | -1 }
  | { type: "approve" }
  | { type: "undoApprove" };

export const startPlan = (): PlanState => ({
  period: 7,
  game: true,
  rain: false,
  countParty: false,
  amounts: {},
  approved: [],
});

export type Order = { item: Item; day: number; arrives: number; amount: number };
/** One day's need, and where it comes from. */
export type Day = { need: number; have: number; ordered: number; short: number };
export type ItemPlan = {
  item: Item;
  /** Used in a normal week. */
  weekly: number;
  days: Day[];
  orders: Order[];
  /** What the math suggests for the first order, before the owner changes it. */
  suggested: number;
  /** First day the stock on hand is not enough. */
  runsOut?: number;
  /** The first order is more than the kitchen can use while it stays good. */
  tooMuch: boolean;
};

const EPSILON = 1e-6;
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

export function weeklyUse(item: Item, countParty: boolean): number {
  const weeks = item.used.filter((_, i) => countParty || i !== item.party);
  return sum(weeks) / weeks.length;
}

export function needOn(day: number, item: Item, s: PlanState): number {
  const game = s.game && day === GAME_DAY ? item.gameLift : 0;
  const rain = s.rain && RAIN_DAYS.includes(day) ? RAIN_LIFT : 0;
  const booked = item.booked?.day === day ? item.booked.amount : 0;
  return weeklyUse(item, s.countParty) * WEEK[day % 7] * (1 + game + rain) + booked;
}

export function planItem(item: Item, s: PlanState): ItemPlan {
  const need = (from: number, to: number) =>
    sum(Array.from({ length: Math.max(0, to - from) }, (_, i) => needOn(from + i, item, s)));
  const plan: ItemPlan = {
    item,
    weekly: weeklyUse(item, s.countParty),
    days: [],
    orders: [],
    suggested: 0,
    tooMuch: false,
  };
  let have = item.onHand;
  let ordered = 0;

  for (let day = 0; day < s.period; day++) {
    const today = needOn(day, item, s);
    const stock = have + ordered;
    if (stock < today - EPSILON) {
      plan.runsOut ??= day;
      // Nothing ordered today can arrive sooner than the supplier's lead time.
      if (day >= item.lead) {
        const fresh = day + item.keeps;
        const missing = need(day, Math.min(s.period, fresh)) - stock;
        let amount = Math.ceil(missing / item.step - EPSILON) * item.step;
        if (plan.orders.length === 0) {
          plan.suggested = amount;
          amount = s.amounts[item.id] ?? amount;
          plan.tooMuch = amount - item.step >= need(day, fresh) - stock;
        }
        plan.orders.push({ item, day: day - item.lead, arrives: day, amount });
        ordered += amount;
      }
    }
    const fromHave = Math.min(have, today);
    const fromOrdered = Math.min(ordered, today - fromHave);
    have -= fromHave;
    ordered -= fromOrdered;
    const short = today - fromHave - fromOrdered;
    plan.days.push({
      need: today,
      have: fromHave,
      ordered: fromOrdered,
      short: short > EPSILON ? short : 0,
    });
  }
  return plan;
}

export const cost = (orders: Order[]) => sum(orders.map((o) => o.amount * o.item.price));

export function planAll(s: PlanState) {
  const items = ITEMS.map((item) => planItem(item, s));
  const orders = items.flatMap((p) => p.orders).sort((a, b) => a.day - b.day);
  const days = [...new Set(orders.map((o) => o.day))];
  return {
    items,
    orders,
    byDay: days.map((day) => ({ day, orders: orders.filter((o) => o.day === day) })),
    today: orders.filter((o) => o.day === 0),
  };
}

export function stepPlan(s: PlanState, action: PlanAction): PlanState {
  switch (action.type) {
    case "period":
      return { ...s, period: action.period };
    case "toggle":
      return { ...s, [action.what]: !s[action.what] };
    case "change": {
      const item = ITEMS.find((i) => i.id === action.id);
      if (!item || s.approved.includes(item.id)) return s;
      const current = planItem(item, s).orders[0]?.amount;
      if (current === undefined) return s;
      const amount = Math.max(item.step, current + action.by * item.step);
      return { ...s, amounts: { ...s.amounts, [item.id]: amount } };
    }
    case "approve": {
      // Approved amounts are fixed. Later orders adjust around them.
      const { today } = planAll(s);
      const fixed = Object.fromEntries(today.map((o) => [o.item.id, o.amount]));
      return {
        ...s,
        amounts: { ...s.amounts, ...fixed },
        approved: today.map((o) => o.item.id),
      };
    }
    case "undoApprove":
      return { ...s, approved: [] };
  }
}
