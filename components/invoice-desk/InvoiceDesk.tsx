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
  money,
  NEEDED,
  permission,
  start,
  step,
  summary,
} from "./engine";
import { HowItWorks } from "./HowItWorks";
import { amount, type Lang, LANGUAGES, TEXT, type Text } from "./text";
import { useReadAloud } from "./useReadAloud";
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

const KINDS: Kind[] = ["match", "count", "price", "bank"];

/** The wall behind the papers changes with every bill. */
const GROUNDS = ["#f2b632", "#2e6f62", "#e4574a", "#5b3a9e"];

const dollars = (n: number) => `$${n}`;

/* ---------- What the agent says ---------- */

type Fact = [term: string, value: string];
type Choice = { label: string; action: Action };
type Card = {
  title: string;
  body?: string;
  facts?: Fact[];
  /** Draft to the supplier, sent with the payment. */
  message?: string;
  choices: Choice[];
  /** Shown after "Not right". */
  more?: Choice[];
};

function cardFor(s: DeskState, bill: Bill, a: Assessment, t: Text, lang: Lang): Card {
  const total = money(a.total);
  const pay = money(a.pay);

  if (s.phase === "offer") {
    return {
      title: t.offer,
      body: t.offerBody(NEEDED),
      choices: [
        ...LIMIT_CHOICES.map((limit) => ({
          label: t.upTo(dollars(limit)),
          action: { type: "grant", limit } as const,
        })),
        { label: t.keepAsking, action: { type: "keepAsking" } },
      ],
    };
  }
  if (s.phase === "report") {
    const why = t.paidWhy(dollars(s.trust[a.kind].limit ?? 0));
    return {
      title: t.paidIt(pay),
      body: a.usedScaleRule ? `${why} ${t.usedScale}` : why,
      choices: [
        { label: t.next, action: { type: "next" } },
        { label: t.cancelIt, action: { type: "stopAgent" } },
      ],
    };
  }
  if (s.phase === "callback") {
    return {
      title: t.wrong,
      body: t.wrongBody(amount(bill.lines[0].received, bill.lines[0].unit, lang)),
      choices: [
        { label: t.useScale(total), action: { type: "teachScale" } },
        { label: t.payAnyway(pay), action: { type: "disputeAnyway" } },
      ],
    };
  }
  if (a.kind === "bank") {
    const hold: Choice = { label: t.willCall, action: { type: "hold" } };
    return {
      title: s.refusedBank ? t.callFirst : t.newBank,
      body: s.refusedBank ? t.callFirstBody : t.newBankBody,
      facts: [
        [t.onFile, bill.bank.onFile],
        [t.thisBill, bill.bank.onInvoice],
      ],
      choices: s.refusedBank ? [hold] : [hold, { label: t.payIt, action: { type: "payNewBank" } }],
    };
  }

  const p = permission(a, s.trust);
  const notes = [
    a.usedScaleRule && t.usedScale,
    !p.alone && p.why === "over-limit" && t.overLimit(dollars(p.limit ?? 0)),
  ].filter(Boolean);
  const card: Card = {
    title: t.payAsk(pay),
    body: notes.join(" ") || undefined,
    choices: [{ label: t.pay(pay), action: { type: "agree" } }],
    more: [{ label: t.wait, action: { type: "hold" } }],
  };

  const f = a.findings[0];
  if (!f) {
    const facts: Fact[] = [
      [t.count, "✓"],
      [t.price, "✓"],
      [t.bank, "✓"],
    ];
    return { ...card, facts };
  }

  const show = (n: number) => (f.kind === "price" ? money(n) : amount(n, f.line.unit, lang));
  const expected = f.kind === "price" ? t.agreed : f.source === "slip" ? t.arrived : t.ordered;
  const facts: Fact[] = [
    [t.billed, show(f.billed)],
    [expected, show(f.expected)],
    [t.takenOff, money(a.difference)],
  ];
  const more: Choice[] = [{ label: t.payAll(total), action: { type: "payInFull" } }];
  if (f.kind === "count" && f.line.weighed) {
    more.unshift({ label: t.useScale(total), action: { type: "teachScale" } });
  }
  return {
    ...card,
    body: [f.line.item[lang], ...notes].join(". "),
    facts,
    message: `${f.line.item[lang]}. ${facts[0].join(": ")}. ${facts[1].join(": ")}. ${t.wePay(pay)}`,
    more: [...more, ...(card.more ?? [])],
  };
}

const aloud = ({ title, body, facts = [] }: Card, t: Text) => {
  const matches = facts.length > 0 && facts.every(([, value]) => value === "✓");
  const details = matches ? [t.kinds.match] : facts.map(([term, value]) => `${term}: ${value}`);
  return [title, body, ...details]
    .filter(Boolean)
    .join(". ")
    .replace(/([.?!])\./g, "$1");
};

/* ---------- The desk ---------- */

export function InvoiceDesk() {
  const [lang, setLang] = useState<Lang>("en");
  const [{ past, now: s }, send] = useReducer(reduce, null, () => ({ past: [], now: start() }));
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const steps = useRef(0);
  const t = TEXT[lang];

  // A link with ?lang= wins, then the visitor's own language when it is one of ours.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("lang");
    const wanted = [asked, navigator.language].map((l) => l?.toLowerCase().slice(0, 2));
    const found = wanted.flatMap((l) => LANGUAGES.filter(({ code }) => code === l))[0];
    if (found) setLang(found.code);
  }, []);

  const choose = (code: Lang) => {
    setLang(code);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", code);
      window.history.replaceState(window.history.state, "", url);
    } catch {
      // Some embeds don't allow it. The toggle still works.
    }
  };

  // After each decision, bring the next question into view and to screen readers.
  useEffect(() => {
    if (past.length === steps.current) return;
    steps.current = past.length;
    heading.current?.focus({ preventScroll: true });
    const top = root.current?.querySelector(".desk-bar");
    if (top && (top.getBoundingClientRect().top < 0 || window.innerWidth < 900)) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      top.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    }
  }, [past.length]);

  const done = s.phase === "done";
  const bill = done ? null : BILLS[s.index];
  const a = bill && assess(bill, s.rules);
  const card = bill && a ? cardFor(s, bill, a, t, lang) : null;
  const ending = s.rules.goByScale ? t.learned : t.notLearned;
  const reader = useReadAloud(card ? aloud(card, t) : `${t.done}. ${ending}`, lang);

  return (
    <section className="invoice-desk" lang={lang} ref={root} aria-label={t.title}>
      <div className="desk-langs">
        {LANGUAGES.map(({ code, name }) => (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={code === lang}
            onClick={() => choose(code)}
          >
            {name}
          </button>
        ))}
      </div>
      <h1>{t.title}</h1>
      <p className="desk-intro">{t.intro}</p>
      <p className="desk-sample">{t.sample}</p>

      <div className="desk-bar">
        <span>{done ? t.done : t.billOf(s.index + 1, BILLS.length)}</span>
        {past.length > 0 && (
          <button type="button" className="desk-link" onClick={() => send({ type: "undo" })}>
            {t.undo}
          </button>
        )}
        {reader.available && (
          <button
            type="button"
            className="desk-listen"
            aria-pressed={reader.on}
            onClick={reader.toggle}
          >
            <Speaker />
            {t.listen}
          </button>
        )}
      </div>

      <div className={done ? "desk-main-row is-done" : "desk-main-row"}>
        {bill && a && card ? (
          <>
            <div className="desk-say">
              <Question
                key={`${s.index}-${s.phase}`}
                card={card}
                supplier={bill.supplier}
                t={t}
                heading={heading}
                send={send}
              />
              <Steps s={s} bill={bill} a={a} t={t} lang={lang} />
            </div>
            <Papers
              bill={bill}
              a={a}
              t={t}
              lang={lang}
              ground={GROUNDS[s.index % GROUNDS.length]}
            />
          </>
        ) : (
          <Summary s={s} t={t} ending={ending} heading={heading} send={send} />
        )}
      </div>

      <h2 className="desk-alone">{t.alone}</h2>
      <p className="desk-rule">{t.aloneRule(NEEDED)}</p>
      <ul className="desk-labels">
        {KINDS.map((kind) => (
          <TrustLabel key={kind} kind={kind} s={s} t={t} send={send} />
        ))}
      </ul>
      <HowItWorks lang={lang === "es" ? "es" : "en"} />
    </section>
  );
}

function Speaker() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor" />
      <path
        d="M16 8.5a5 5 0 0 1 0 7M18.7 5.8a9 9 0 0 1 0 12.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

type Heading = React.Ref<HTMLHeadingElement>;
type QuestionProps = { card: Card; supplier: string; t: Text; heading: Heading; send: Send };

function Question({ card, supplier, t, heading, send }: QuestionProps) {
  const [open, setOpen] = useState(false);
  const choices = open ? [...card.choices, ...(card.more ?? [])] : card.choices;
  return (
    <>
      <p className="desk-source">{supplier}</p>
      <h2 ref={heading} tabIndex={-1}>
        {card.title}
      </h2>
      {card.body && <p>{card.body}</p>}
      {card.facts && (
        <dl className="desk-facts">
          {card.facts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="desk-buttons">
        {choices.map(({ label, action }, i) => (
          <button
            key={label}
            type="button"
            className={i === 0 ? "desk-main" : undefined}
            onClick={() => send(action)}
          >
            {label}
          </button>
        ))}
        {card.more && !open && (
          <button type="button" onClick={() => setOpen(true)}>
            {t.notRight}
          </button>
        )}
      </div>
      {card.message && (
        <details>
          <summary>{t.message}</summary>
          <p>
            {card.message} {t.sentInEnglish && <em>{t.sentInEnglish}</em>}
          </p>
        </details>
      )}
    </>
  );
}

/* ---------- The three records the restaurant already has ---------- */

type BillProps = { bill: Bill; a: Assessment; t: Text; lang: Lang };

function Papers({ bill, a, t, lang, ground }: BillProps & { ground: string }) {
  const flagged = (line: Line, kind: "count" | "price") =>
    a.findings.some((f) => f.line === line && f.kind === kind);
  const newBank = a.kind === "bank";
  const { slip } = bill;
  return (
    <div className="desk-papers" style={{ background: ground }}>
      <div className="desk-invoice">
        <p className="desk-source">{t.invoice}</p>
        <div lang="en">
          <h3>{bill.supplier}</h3>
          <p className={newBank ? "desk-flag" : undefined}>{bill.from}</p>
          <table>
            <tbody>
              {bill.lines.map((line) => (
                <tr key={line.item.en}>
                  <td>{line.item.en}</td>
                  <td>
                    <Mark on={flagged(line, "count")}>{amount(line.billed, line.unit, "en")}</Mark>
                  </td>
                  <td>
                    <Mark on={flagged(line, "price")}>{money(line.billedPrice)}</Mark>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="desk-total">
            <span>Total</span>
            <strong>{money(a.total)}</strong>
          </p>
          <p>
            Bank account <Mark on={newBank}>{bill.bank.onInvoice}</Mark>
          </p>
        </div>
      </div>

      <div className="desk-slip">
        <p className="desk-source">{t.slip}</p>
        <p className="desk-hand" lang={slip.lang}>
          {slip.text[slip.lang]} <span>{slip.by}</span>
        </p>
        {slip.lang !== lang && <p className="desk-translated">{slip.text[lang]}</p>}
      </div>

      <div className="desk-sheet">
        <p className="desk-source">{t.order}</p>
        <table>
          <tbody>
            {bill.lines.map((line) => (
              <tr key={line.item.en}>
                <td>{line.item[lang]}</td>
                <td>{amount(line.ordered, line.unit, lang)}</td>
                <td>{money(line.agreedPrice)}</td>
              </tr>
            ))}
            <tr>
              <td>{t.bank}</td>
              <td colSpan={2}>{bill.bank.onFile}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Mark({ on, children }: { on: boolean; children: React.ReactNode }) {
  return on ? <mark>{children}</mark> : <>{children}</>;
}

/* ---------- The work behind one suggestion ---------- */

function Steps({ s, bill, a, t, lang }: BillProps & { s: DeskState }) {
  const received = bill.lines
    .map((l) => `${l.item[lang]}, ${amount(l.received, l.unit, lang)}`)
    .join("; ");
  const checks = a.findings.map((f) => {
    const show = (n: number) => (f.kind === "price" ? money(n) : amount(n, f.line.unit, lang));
    return `${f.line.item[lang]}: ${show(f.billed)} ≠ ${show(f.expected)}`;
  });
  if (a.kind === "bank") checks.push(`${t.bank}: ${bill.bank.onInvoice} ≠ ${bill.bank.onFile}`);
  if (checks.length === 0) checks.push(`${t.count} ✓ ${t.price} ✓ ${t.bank} ✓`);

  const p = permission(a, s.trust);
  const rule = p.alone
    ? t.upTo(dollars(p.limit))
    : p.why === "never"
      ? t.alwaysYou
      : p.why === "over-limit"
        ? t.overLimit(dollars(p.limit ?? 0))
        : `${t.asksYou}: ${t.streak(s.trust[a.kind].streak, NEEDED)}`;

  const rows: Fact[] = [
    [t.aiReads, `${t.invoice}: ${money(a.total)}`],
    [t.aiReads, `${t.slip}: ${received}`],
    ...checks.map((c): Fact => [t.mathCheck, c]),
    [t.rule, rule],
  ];
  return (
    <details className="desk-steps">
      <summary>{t.how}</summary>
      <ol>
        {rows.map(([who, what]) => (
          <li key={what}>
            <b>{who}</b>
            <span>{what}</span>
          </li>
        ))}
      </ol>
    </details>
  );
}

/* ---------- Trust, one wall label for each kind of bill ---------- */

function TrustLabel({ kind, s, t, send }: { kind: Kind; s: DeskState; t: Text; send: Send }) {
  const { streak, limit } = s.trust[kind];
  const alone = limit !== null;
  return (
    <li className={alone ? "is-alone" : undefined}>
      <h3>{t.kinds[kind]}</h3>
      <div className="desk-run">
        {kind === "bank" ? (
          <span className="is-never">{t.alwaysYou}</span>
        ) : alone ? (
          <>
            <span>{t.upTo(dollars(limit))}</span>
            {s.phase === "ask" && (
              <button type="button" onClick={() => send({ type: "takeBack", kind })}>
                {t.stop}
              </button>
            )}
          </>
        ) : (
          <>
            <span>{t.asksYou}</span>
            <span
              className="desk-count"
              role="img"
              aria-label={t.streak(Math.min(streak, NEEDED), NEEDED)}
            >
              {Array.from({ length: NEEDED }, (_, i) => (
                <i key={i} className={i < streak ? "is-earned" : undefined}>
                  {i < streak && "✓"}
                </i>
              ))}
            </span>
          </>
        )}
      </div>
    </li>
  );
}

/* ---------- End of the pile ---------- */

type SummaryProps = { s: DeskState; t: Text; ending: string; heading: Heading; send: Send };

function Summary({ s, t, ending, heading, send }: SummaryProps) {
  const n = summary(s);
  const facts: [string, string | number][] = [
    [t.you, n.byYou],
    [t.ai, n.byAgent],
    [t.paid, money(n.paid)],
    [t.takenOff, money(n.deducted)],
    [t.held, n.held],
  ];
  return (
    <div className="desk-say">
      <h2 ref={heading} tabIndex={-1}>
        {t.done}
      </h2>
      <p>{ending}</p>
      <dl className="desk-facts">
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="desk-buttons">
        <button type="button" className="desk-main" onClick={() => send({ type: "restart" })}>
          {t.restart}
        </button>
      </div>
    </div>
  );
}
