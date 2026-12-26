import { BILLS, type Bill, type Line } from "./bills.ts";

/**
 * The part of the agent that is plain code: the math, the limits and the rules
 * for earning autonomy. No model decides any of this.
 */

export type Kind = "match" | "count" | "price" | "bank";

/** Agreements in a row before the agent may ask to handle a kind of bill alone. */
export const NEEDED = 3;
export const LIMIT_CHOICES = [250, 500] as const;

/** Things the owner has taught the agent. */
export type Rules = { goByScale: boolean };

export type Finding = {
  line: Line;
  kind: "count" | "price";
  billed: number;
  expected: number;
  /** Where the expected number came from. */
  source: "slip" | "order";
};

export type Assessment = {
  kind: Kind;
  total: number;
  pay: number;
  difference: number;
  findings: Finding[];
  /** True when a rule the owner taught changed the result. */
  usedScaleRule: boolean;
};

const cents = (n: number) => Math.round(n * 100) / 100;
export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export function assess(bill: Bill, rules: Rules): Assessment {
  const findings: Finding[] = [];
  let total = 0;
  let pay = 0;
  let usedScaleRule = false;

  for (const line of bill.lines) {
    // The agent's starting mistake: for food sold by weight it trusts the order,
    // when the kitchen scale is what counts. The owner has to teach it that.
    const byOrder = Boolean(line.weighed) && !rules.goByScale;
    const expected = byOrder ? line.ordered : line.received;
    if (line.weighed && rules.goByScale && line.ordered !== line.received) usedScaleRule = true;

    if (line.billed > expected) {
      const source = byOrder ? "order" : "slip";
      findings.push({ line, kind: "count", billed: line.billed, expected, source });
    }
    if (line.billedPrice > line.agreedPrice) {
      findings.push({
        line,
        kind: "price",
        billed: line.billedPrice,
        expected: line.agreedPrice,
        source: "order",
      });
    }
    total += line.billed * line.billedPrice;
    pay += Math.min(line.billed, expected) * Math.min(line.billedPrice, line.agreedPrice);
  }

  const kind: Kind =
    bill.bank.onFile !== bill.bank.onInvoice ? "bank" : (findings[0]?.kind ?? "match");
  total = cents(total);
  pay = cents(pay);
  return { kind, total, pay, difference: cents(total - pay), findings, usedScaleRule };
}

export type Trust = {
  streak: number;
  /** Dollar limit for handling this kind alone. Null means it always asks. */
  limit: number | null;
  offered: boolean;
};

export type TrustByKind = Record<Kind, Trust>;

export type Permission =
  | { alone: true; limit: number }
  | { alone: false; why: "never" | "not-earned" | "over-limit"; limit: number | null };

export function permission(a: Assessment, trust: TrustByKind): Permission {
  const { limit } = trust[a.kind];
  if (a.kind === "bank") return { alone: false, why: "never", limit: null };
  if (limit === null) return { alone: false, why: "not-earned", limit };
  if (a.total > limit) return { alone: false, why: "over-limit", limit };
  return { alone: true, limit };
}

export type LogEntry = {
  id: string;
  supplier: string;
  kind: Kind;
  by: "you" | "agent";
  outcome: "paid" | "held";
  total: number;
  paid: number;
};

export type Phase =
  /** Waiting for the owner's decision. */
  | "ask"
  /** The agent handled this one and is reporting it. */
  | "report"
  /** Three in a row: the agent asks for more room. */
  | "offer"
  /** The supplier pushed back on a deduction the owner approved. */
  | "callback"
  | "done";

export type DeskState = {
  index: number;
  phase: Phase;
  trust: TrustByKind;
  rules: Rules;
  log: LogEntry[];
  /** The owner tried to pay a new bank account and was told no. */
  refusedBank: boolean;
};

export type Action =
  | { type: "agree" }
  | { type: "payInFull" }
  | { type: "teachScale" }
  | { type: "disputeAnyway" }
  | { type: "hold" }
  | { type: "payNewBank" }
  | { type: "grant"; limit: number }
  | { type: "keepAsking" }
  | { type: "takeBack"; kind: Kind }
  | { type: "stopAgent" }
  | { type: "next" };

const freshTrust = (): Trust => ({ streak: 0, limit: null, offered: false });

export function start(): DeskState {
  return {
    index: 0,
    phase: "ask",
    trust: { match: freshTrust(), count: freshTrust(), price: freshTrust(), bank: freshTrust() },
    rules: { goByScale: false },
    log: [],
    refusedBank: false,
  };
}

/** The slip backs the supplier, so a deduction here would be wrong. */
export function isWrongCall(bill: Bill, a: Assessment): boolean {
  return a.difference > 0 && assess(bill, { goByScale: true }).difference === 0;
}

function record(s: DeskState, entry: Pick<LogEntry, "by" | "outcome" | "paid">): DeskState {
  const bill = BILLS[s.index];
  const { kind, total } = assess(bill, s.rules);
  return {
    ...s,
    log: [...s.log, { id: bill.id, supplier: bill.supplier, kind, total, ...entry }],
  };
}

function setTrust(s: DeskState, kind: Kind, change: Partial<Trust>): DeskState {
  return { ...s, trust: { ...s.trust, [kind]: { ...s.trust[kind], ...change } } };
}

function advance(s: DeskState): DeskState {
  const index = s.index + 1;
  if (index >= BILLS.length) return { ...s, index, phase: "done" };
  const next: DeskState = { ...s, index, phase: "ask", refusedBank: false };
  const a = assess(BILLS[index], next.rules);
  if (!permission(a, next.trust).alone) return next;
  return { ...record(next, { by: "agent", outcome: "paid", paid: a.pay }), phase: "report" };
}

const ALLOWED: Record<Phase, Action["type"][]> = {
  ask: ["agree", "payInFull", "teachScale", "hold", "payNewBank", "takeBack"],
  report: ["next", "stopAgent"],
  offer: ["grant", "keepAsking"],
  callback: ["teachScale", "disputeAnyway"],
  done: [],
};

export function step(s: DeskState, action: Action): DeskState {
  if (!ALLOWED[s.phase].includes(action.type)) return s;
  const bill = BILLS[s.index];
  const a = assess(bill, s.rules);
  const { kind } = a;
  const paid = (amount: number) => record(s, { by: "you", outcome: "paid", paid: amount });

  switch (action.type) {
    case "agree": {
      if (kind === "bank") return s;
      if (isWrongCall(bill, a)) return { ...s, phase: "callback" };
      const streak = s.trust[kind].streak + 1;
      const next = setTrust(paid(a.pay), kind, { streak });
      const earned = streak >= NEEDED && !next.trust[kind].offered;
      return earned ? { ...next, phase: "offer" } : advance(next);
    }
    case "payInFull":
      if (kind === "bank") return s;
      return advance(setTrust(paid(a.total), kind, { streak: 0, limit: null }));
    case "teachScale": {
      const next = setTrust(paid(a.total), kind, { streak: 0, limit: null });
      return advance({ ...next, rules: { ...s.rules, goByScale: true } });
    }
    case "disputeAnyway":
      return advance(setTrust(paid(a.pay), kind, { streak: 0, limit: null }));
    case "hold":
      return advance(record(s, { by: "you", outcome: "held", paid: 0 }));
    case "payNewBank":
      return kind === "bank" ? { ...s, refusedBank: true } : s;
    case "grant":
      return advance(setTrust(s, kind, { limit: action.limit, offered: true }));
    case "keepAsking":
      return advance(setTrust(s, kind, { offered: true }));
    case "takeBack":
      return setTrust(s, action.kind, { limit: null, streak: 0, offered: false });
    case "stopAgent": {
      const log = s.log.map((e, i) =>
        i === s.log.length - 1
          ? { ...e, by: "you" as const, outcome: "held" as const, paid: 0 }
          : e,
      );
      return advance(setTrust({ ...s, log }, kind, { limit: null, streak: 0, offered: false }));
    }
    case "next":
      return advance(s);
  }
}

export function summary(s: DeskState) {
  const sum = (entries: LogEntry[], pick: (e: LogEntry) => number) =>
    cents(entries.reduce((n, e) => n + pick(e), 0));
  const paid = s.log.filter((e) => e.outcome === "paid");
  return {
    byYou: s.log.filter((e) => e.by === "you").length,
    byAgent: s.log.filter((e) => e.by === "agent").length,
    paid: sum(paid, (e) => e.paid),
    deducted: sum(paid, (e) => e.total - e.paid),
    held: s.log.filter((e) => e.outcome === "held").length,
  };
}
