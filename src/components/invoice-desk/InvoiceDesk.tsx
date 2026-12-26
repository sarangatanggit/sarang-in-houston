"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { BILLS, type Bill, type Line } from "./bills";
import {
  type Action,
  assess,
  type Assessment,
  type DeskState,
  type Kind,
  LIMIT_CHOICES,
  type LogEntry,
  money,
  NEEDED,
  permission,
  type Rules,
  start,
  step,
  summary,
} from "./engine";
import "./invoice-desk.css";

type History = { past: DeskState[]; now: DeskState };
type Send = (action: Action | { type: "undo" } | { type: "restart" }) => void;

function reduce(h: History, action: Parameters<Send>[0]): History {
  if (action.type === "restart") return { past: [], now: start() };
  if (action.type === "undo") {
    const now = h.past.at(-1);
    return now ? { past: h.past.slice(0, -1), now } : h;
  }
  const now = step(h.now, action);
  return now === h.now ? h : { past: [...h.past, h.now], now };
}

const SIGNS: { kind: Kind; sign: string; about: string }[] = [
  { kind: "match", sign: "MATCHES", about: "Everything lines up" },
  { kind: "count", sign: "COUNTS", about: "Billed for more than arrived" },
  { kind: "price", sign: "PRICES", about: "Charged over the agreed price" },
  { kind: "bank", sign: "BANK", about: "New account to pay" },
];

const amount = (n: number, unit: string) =>
  unit === "lb" ? `${n} lb` : `${n} ${n === 1 ? unit : unit === "box" ? "boxes" : `${unit}s`}`;

export function InvoiceDesk() {
  const [{ past, now: s }, send] = useReducer(reduce, null, () => ({ past: [], now: start() }));
  const heading = useRef<HTMLHeadingElement>(null);
  const lastStep = useRef(0);

  // After each decision, bring the next question into view and to screen readers.
  useEffect(() => {
    if (past.length === lastStep.current) return;
    lastStep.current = past.length;
    const card = heading.current?.closest<HTMLElement>(".desk-card");
    heading.current?.focus({ preventScroll: true });
    if (card && (card.getBoundingClientRect().top < 0 || window.innerWidth < 900)) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      card.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    }
  }, [past.length]);

  const done = s.phase === "done";

  return (
    <section className="invoice-desk" aria-label="Invoice desk demo">
      <div className="desk-inner">
        <div className="desk-card">
          <div className="desk-bar">
            <span>{done ? "All done" : `Bill ${s.index + 1} of ${BILLS.length}`}</span>
            <button
              type="button"
              className="desk-link"
              disabled={past.length === 0}
              onClick={() => send({ type: "undo" })}
            >
              Undo
            </button>
          </div>
          {done ? (
            <Summary s={s} heading={heading} send={send} />
          ) : (
            <BillView key={s.index} s={s} heading={heading} send={send} />
          )}
        </div>

        <aside className="desk-side">
          <h3>What it may do alone</h3>
          <ul className="desk-signs">
            {SIGNS.map((sign) => (
              <Sign key={sign.kind} {...sign} s={s} send={send} />
            ))}
          </ul>
          {s.log.length > 0 && <Done log={s.log} />}
        </aside>
      </div>
    </section>
  );
}

type ViewProps = { s: DeskState; heading: React.Ref<HTMLHeadingElement>; send: Send };

function BillView({ s, heading, send }: ViewProps) {
  const bill = BILLS[s.index];
  const a = assess(bill, s.rules);
  return (
    <>
      <Papers bill={bill} a={a} />
      <div className="desk-say">
        <Question s={s} bill={bill} a={a} heading={heading} send={send} />
        <Steps s={s} bill={bill} a={a} />
      </div>
    </>
  );
}

/* ---------- The three records the restaurant already has ---------- */

function Papers({ bill, a }: { bill: Bill; a: Assessment }) {
  const flagged = (line: Line, kind: "count" | "price") =>
    a.findings.find((f) => f.line === line && f.kind === kind);
  const newBank = a.kind === "bank";
  return (
    <div className="desk-papers">
      <div className="desk-invoice">
        <p className="desk-source">Emailed invoice</p>
        <h3>{bill.supplier}</h3>
        <p className={newBank ? "desk-flag" : undefined}>{bill.from}</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Billed</th>
              <th scope="col">Price</th>
            </tr>
          </thead>
          <tbody>
            {bill.lines.map((line) => (
              <tr key={line.item}>
                <td>{line.item}</td>
                <td>
                  <Mark on={flagged(line, "count")}>{amount(line.billed, line.unit)}</Mark>
                </td>
                <td>
                  <Mark on={flagged(line, "price")}>{money(line.billedPrice)}</Mark>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="desk-total">
          <span>Total due</span>
          <strong>{money(a.total)}</strong>
        </p>
        <p>
          Pay to account ending <Mark on={newBank}>{bill.bank.onInvoice}</Mark>
        </p>
      </div>

      <div className="desk-slip">
        <p className="desk-source">Kitchen delivery slip</p>
        <p className="desk-hand">
          {bill.slip.text} <span>{bill.slip.by}</span>
        </p>
        {bill.slip.english && <p className="desk-english">In English: {bill.slip.english}</p>}
      </div>

      <div className="desk-sheet">
        <p className="desk-source">Your order sheet</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Ordered</th>
              <th scope="col">Agreed</th>
            </tr>
          </thead>
          <tbody>
            {bill.lines.map((line) => (
              <tr key={line.item}>
                <td>{line.item}</td>
                <td>{amount(line.ordered, line.unit)}</td>
                <td>{money(line.agreedPrice)}</td>
              </tr>
            ))}
            <tr>
              <td>Bank on file</td>
              <td colSpan={2}>ending {bill.bank.onFile}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Mark({ on, children }: { on: unknown; children: React.ReactNode }) {
  return on ? <mark>{children}</mark> : <>{children}</>;
}

/* ---------- What the agent says, and what the owner can answer ---------- */

function suggestion(a: Assessment): { title: string; body: string; draft?: string } {
  const [f] = a.findings;
  if (!f) {
    return {
      title: `Pay ${money(a.total)}?`,
      body: a.usedScaleRule
        ? "It matches the kitchen scale, which is what you told me to go by."
        : "The invoice, the delivery slip and your order sheet all agree.",
    };
  }
  const { item, unit } = f.line;
  const name = item.toLowerCase();
  if (f.kind === "price") {
    return {
      title: `Pay ${money(a.pay)} instead of ${money(a.total)}?`,
      body: `They charged ${money(f.billed)} a ${unit} for ${name}. You agreed on ${money(f.expected)}.`,
      draft: `Hi, our agreed price for ${name} is ${money(f.expected)} a ${unit}, and this bill has ${money(f.billed)}. We're paying ${money(a.pay)}. Please send a corrected invoice.`,
    };
  }
  const verb = f.source === "slip" ? "got" : "ordered";
  return {
    title: `Pay ${money(a.pay)} instead of ${money(a.total)}?`,
    body: `They billed ${amount(f.billed, unit)} of ${name}. You ${verb} ${amount(f.expected, unit)}.`,
    draft: `Hi, we ${verb} ${amount(f.expected, unit)} of ${name} and were billed for ${amount(f.billed, unit)}. We're paying ${money(a.pay)}. Please send a credit for ${money(a.difference)}.`,
  };
}

function Question({ s, bill, a, heading, send }: ViewProps & { bill: Bill; a: Assessment }) {
  const [other, setOther] = useState(false);
  const h = (text: string) => (
    <h2 ref={heading} tabIndex={-1}>
      {text}
    </h2>
  );
  const button = (label: string, action: Action, main = false) => (
    <button
      key={label}
      type="button"
      className={main ? "desk-main" : undefined}
      onClick={() => send(action)}
    >
      {label}
    </button>
  );

  if (s.phase === "offer") {
    return (
      <>
        {h("Want me to pay the ones that match?")}
        <p>
          You agreed with me on {NEEDED} matching bills in a row. I can pay those without asking, up
          to a limit you set. You can take it back any time.
        </p>
        <div className="desk-buttons">
          {LIMIT_CHOICES.map((limit) =>
            button(`Yes, up to $${limit}`, { type: "grant", limit }, limit === 500),
          )}
          {button("Keep asking me", { type: "keepAsking" })}
        </div>
      </>
    );
  }

  if (s.phase === "report") {
    return (
      <>
        {h(`I paid this one: ${money(a.pay)}`)}
        <p>
          {suggestion(a).body} It's under your ${s.trust[a.kind].limit} limit, so I didn't stop you.
        </p>
        <div className="desk-buttons">
          {button("Good, next bill", { type: "next" }, true)}
          {button("Pull it back and ask me", { type: "stopAgent" })}
        </div>
      </>
    );
  }

  if (s.phase === "callback") {
    return (
      <>
        {h("I got this wrong, and we both missed it")}
        <p>
          {bill.supplier} called. Your own slip says {amount(bill.lines[0].received, "lb")}, so the
          bill is right. The payment hasn't left, because everything you approve waits an hour.
        </p>
        <div className="desk-buttons">
          {button("Pay in full, and go by our scale", { type: "teachScale" }, true)}
          {button("Pay less anyway", { type: "disputeAnyway" })}
        </div>
      </>
    );
  }

  if (a.kind === "bank") {
    return (
      <>
        {h(
          s.refusedBank
            ? "I can't do that from an email"
            : "Stop. This bill has a new bank account",
        )}
        <p>
          {s.refusedBank
            ? "A new account needs a phone call first, even when you're the one asking. It takes two minutes, and it's how you find out if someone is posing as your supplier."
            : `The tomatoes are right, but the account changed from ${bill.bank.onFile} to ${bill.bank.onInvoice}, and the email address is new too. Call ${bill.supplier} on the number you already have, not one from this email.`}
        </p>
        <div className="desk-buttons">
          {button("Hold it, I'll call them", { type: "hold" }, true)}
          {!s.refusedBank && button("Pay the new account", { type: "payNewBank" })}
        </div>
      </>
    );
  }

  const { title, body, draft } = suggestion(a);
  const p = permission(a, s.trust);
  const weighed = a.findings.some((f) => f.kind === "count" && f.line.weighed);
  return (
    <>
      {h(title)}
      <p>
        {body}
        {!p.alone &&
          p.why === "over-limit" &&
          ` It's over the $${p.limit} limit you gave me, so I'm asking.`}
      </p>
      {draft && (
        <blockquote>
          <span>Message to {bill.supplier}</span>
          {draft}
        </blockquote>
      )}
      <div className="desk-buttons">
        {button(draft ? `Pay ${money(a.pay)} and send` : "Yes, pay it", { type: "agree" }, true)}
        {!other && (
          <button type="button" onClick={() => setOther(true)}>
            Something's off
          </button>
        )}
        {other && weighed && button("Pay in full, and go by our scale", { type: "teachScale" })}
        {other && draft && button("Pay in full, just this once", { type: "payInFull" })}
        {other && button("Hold it for now", { type: "hold" })}
      </div>
    </>
  );
}

/* ---------- The work behind one suggestion ---------- */

function Steps({ s, bill, a }: { s: DeskState; bill: Bill; a: Assessment }) {
  return (
    <details className="desk-steps">
      <summary>Show how it got here</summary>
      <ol>
        {steps(bill, a, s).map(([who, what]) => (
          <li key={what}>
            <b>{who}</b>
            <span>{what}</span>
          </li>
        ))}
      </ol>
    </details>
  );
}

function steps(bill: Bill, a: Assessment, s: DeskState): [string, string][] {
  const lines = bill.lines.length === 1 ? "1 line" : `${bill.lines.length} lines`;
  const p = permission(a, s.trust);
  const why = p.alone
    ? `Pay alone: ${money(a.total)} is within the $${p.limit} limit.`
    : {
        never: "Always ask: a new bank account is never paid without a call.",
        "not-earned": `Ask: ${s.trust[a.kind].streak} of ${NEEDED} agreements in a row so far.`,
        "over-limit": `Ask: ${money(a.total)} is over the $${p.limit} limit.`,
      }[p.why];
  const checks = a.findings.map((f) =>
    f.kind === "price"
      ? `${f.line.item}: billed ${money(f.billed)}, agreed ${money(f.expected)}.`
      : `${f.line.item}: billed ${amount(f.billed, f.line.unit)}, ${f.source === "slip" ? "slip" : "order"} says ${amount(f.expected, f.line.unit)}.`,
  );
  if (a.kind === "bank")
    checks.push(`Account on file ends ${bill.bank.onFile}, invoice says ${bill.bank.onInvoice}.`);
  if (a.usedScaleRule) checks.push("Used your rule: go by the kitchen scale.");
  if (checks.length === 0) checks.push("Counts, prices and bank account all match.");

  return [
    ["Model reads", `Invoice email: ${lines}, ${money(a.total)}.`],
    [
      "Model reads",
      `Handwritten slip${bill.slip.english ? ", translated from Spanish" : ""}: ${bill.lines
        .map((l) => `${amount(l.received, l.unit)} of ${l.item.toLowerCase()}`)
        .join(", ")}.`,
    ],
    ["Code looks up", "Order sheet: amounts, agreed prices and the bank account on file."],
    ...checks.map((c): [string, string] => ["Code checks", c]),
    ["Rule decides", why],
    ...(a.difference > 0
      ? [
          ["Model writes", "A message to the supplier, sent only if you approve."] as [
            string,
            string,
          ],
        ]
      : []),
  ];
}

/* ---------- Trust, laid one tile at a time ---------- */

function Sign({
  kind,
  sign,
  about,
  s,
  send,
}: (typeof SIGNS)[number] & { s: DeskState; send: Send }) {
  const { streak, limit } = s.trust[kind];
  const never = kind === "bank";
  const progress = Math.min(streak, NEEDED) / NEEDED;
  const laid = never ? 0 : limit !== null ? sign.length : Math.round(sign.length * progress);
  const status = never
    ? "Always you"
    : limit !== null
      ? `On its own up to $${limit}`
      : streak >= NEEDED
        ? "Earned, but still asks you"
        : `Asks you. ${streak} of ${NEEDED} in a row`;
  return (
    <li>
      <div className={never ? "desk-tiles is-never" : "desk-tiles"} aria-hidden="true">
        {[...sign].map((letter, i) => (
          <span key={i} className={i < laid ? "is-laid" : undefined}>
            {letter}
          </span>
        ))}
      </div>
      <p>
        <strong>{about}</strong>
        <span>{status}</span>
        {limit !== null && s.phase === "ask" && (
          <button
            type="button"
            className="desk-link"
            onClick={() => send({ type: "takeBack", kind })}
          >
            Take it back
          </button>
        )}
      </p>
    </li>
  );
}

function Done({ log }: { log: LogEntry[] }) {
  return (
    <>
      <h3>Done so far</h3>
      <ul className="desk-log">
        {[...log].reverse().map((e) => (
          <li key={e.id}>
            <span>
              {e.supplier}
              <small>{e.by === "agent" ? "Agent" : "You"}</small>
            </span>
            <b>{e.outcome === "held" ? "On hold" : money(e.paid)}</b>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ---------- End of the pile ---------- */

function lesson(rules: Rules, trust: DeskState["trust"]): string {
  const limit = trust.match.limit;
  const earned = limit
    ? `Matching bills under $${limit} now take care of themselves.`
    : "It still asks you about every bill, and that's fine. You decide when that changes.";
  const taught = rules.goByScale
    ? " You taught it to go by the kitchen scale for meat."
    : " It still hasn't learned to go by the kitchen scale for meat, so it will get that wrong again.";
  return earned + taught;
}

function Summary({ s, heading, send }: ViewProps) {
  const t = summary(s);
  return (
    <div className="desk-say desk-summary">
      <h2 ref={heading} tabIndex={-1}>
        That's the whole Friday pile
      </h2>
      <p>{lesson(s.rules, s.trust)}</p>
      <dl>
        <div>
          <dt>Bills you decided</dt>
          <dd>{t.byYou}</dd>
        </div>
        <div>
          <dt>Bills it handled alone</dt>
          <dd>{t.byAgent}</dd>
        </div>
        <div>
          <dt>Paid</dt>
          <dd>{money(t.paid)}</dd>
        </div>
        <div>
          <dt>Taken off for shortages and prices</dt>
          <dd>{money(t.deducted)}</dd>
        </div>
        <div>
          <dt>On hold</dt>
          <dd>{t.held}</dd>
        </div>
      </dl>
      <div className="desk-buttons">
        <button type="button" className="desk-main" onClick={() => send({ type: "restart" })}>
          Start over
        </button>
      </div>
    </div>
  );
}
