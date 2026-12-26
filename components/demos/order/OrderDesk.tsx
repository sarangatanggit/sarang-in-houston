"use client";

import { useReducer, useRef, useState } from "react";
import { amount, type Lang } from "../lang";
import { DeskBar } from "../shared";
import {
  cost,
  type Day,
  type ItemPlan,
  type PlanAction,
  type PlanState,
  planAll,
  startPlan,
  stepPlan,
} from "./engine";
import { GAME_DAY, type Item, ITEMS, RAIN_DAYS } from "./items";
import { dayDate, dayLetter, dayName, ORDER_TEXT, type OrderText } from "./text";

const GROUNDS = ["#5b3a9e", "#e4574a", "#f2b632", "#2e6f62", "#e4574a"];
const PERIODS = [7, 14] as const;

const oneDecimal = (n: number) => Math.round(n * 10) / 10;
const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

type Send = (action: PlanAction) => void;
type Shared = { s: PlanState; t: OrderText; lang: Lang };
type Pick = { selected: string; select: (id: string) => void };

/** What to order, how much and by when. Every change redraws the whole plan. */
export function OrderDesk({ lang }: { lang: Lang }) {
  const [s, send] = useReducer(stepPlan, null, startPlan);
  const [selected, setSelected] = useState("brisket");
  const detail = useRef<HTMLDivElement>(null);
  const t = ORDER_TEXT[lang];
  const plan = planAll(s);
  const chosen = plan.items.find((p) => p.item.id === selected) ?? plan.items[0];

  // On a phone the details sit below the list, so bring them into view.
  const select = (id: string) => {
    setSelected(id);
    if (window.innerWidth >= 960) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    detail.current?.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  };

  const shared = { s, t, lang };
  return (
    <section aria-label={t.title}>
      <h1>{t.title}</h1>
      <p className="desk-intro">{t.intro}</p>
      <p className="desk-sample">{t.sample}</p>
      <DeskBar
        place={`${t.today}: ${dayName(0, lang)}`}
        words={aloud(plan, chosen, s, t, lang)}
        lang={lang}
      />
      <Controls {...shared} send={send} />
      <Summary {...shared} plan={plan} />
      <div className="desk-main-row">
        <OrderList {...shared} plan={plan} send={send} selected={selected} select={select} />
        <div className="desk-papers" style={{ background: "#2e6f62" }}>
          <Timeline {...shared} items={plan.items} selected={selected} select={select} />
        </div>
      </div>
      <div ref={detail} className="desk-main-row desk-detail">
        <Detail key={selected} {...shared} plan={chosen} send={send} />
      </div>
      <HowItWorks t={t} />
    </section>
  );
}

type Plan = ReturnType<typeof planAll>;

function firstOut(items: ItemPlan[]) {
  return items
    .filter((p) => p.runsOut !== undefined)
    .sort((a, b) => (a.runsOut ?? 0) - (b.runsOut ?? 0) || a.days[1].need - b.days[1].need)[0] as
    ItemPlan | undefined;
}

function headline({ orders: [order], item }: ItemPlan, t: OrderText, lang: Lang): string {
  if (!order) return t.headNone;
  const size = amount(order.amount, item.unit, lang);
  return order.day === 0 ? t.headToday(size) : t.headBy(size, dayName(order.day, lang));
}

function aloud(plan: Plan, chosen: ItemPlan, s: PlanState, t: OrderText, lang: Lang): string {
  const today = plan.today
    .map((o) => `${o.item.name[lang]}, ${amount(o.amount, o.item.unit, lang)}`)
    .join(". ");
  const status = s.approved.length > 0 ? t.ordered : t.orderToday;
  const why =
    chosen.runsOut === undefined ? "" : t.why(dayName(chosen.runsOut, lang), chosen.item.lead);
  return `${status}: ${today}. ${chosen.item.name[lang]}. ${headline(chosen, t, lang)}. ${why}`;
}

/* ---------- What the owner knows ---------- */

function Controls({ s, t, send }: Shared & { send: Send }) {
  return (
    <div className="desk-controls">
      <div className="desk-switch">
        {PERIODS.map((period) => (
          <button
            key={period}
            type="button"
            aria-pressed={s.period === period}
            onClick={() => send({ type: "period", period })}
          >
            {t.period[period]}
          </button>
        ))}
      </div>
      <fieldset>
        <legend>{t.coming}</legend>
        {(["game", "rain"] as const).map((what) => (
          <label key={what}>
            <input
              type="checkbox"
              checked={s[what]}
              onChange={() => send({ type: "toggle", what })}
            />
            {t[what]}
          </label>
        ))}
      </fieldset>
    </div>
  );
}

function Summary({ t, lang, plan }: Shared & { plan: Plan }) {
  const out = firstOut(plan.items);
  return (
    <dl className="desk-tiles">
      <div>
        <dt>{t.orderToday}</dt>
        <dd>{dollars(cost(plan.today))}</dd>
      </div>
      <div>
        <dt>{t.total}</dt>
        <dd>{dollars(cost(plan.orders))}</dd>
      </div>
      {out?.runsOut !== undefined && (
        <div>
          <dt>{t.runsOutFirst}</dt>
          <dd>
            {out.item.name[lang]} <small>{dayName(out.runsOut, lang)}</small>
          </dd>
        </div>
      )}
    </dl>
  );
}

/* ---------- The order list ---------- */

type ListProps = Shared & Pick & { plan: Plan; send: Send };

function OrderList({ s, t, lang, plan, send, selected, select }: ListProps) {
  const approved = s.approved.length > 0;
  const group = ({ day, orders }: Plan["byDay"][number]) => (
    <div key={day}>
      <h3>{day === 0 ? t.today : t.by(dayName(day, lang))}</h3>
      <ul>
        {orders.map(({ item, amount: size }) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={item.id === selected}
              onClick={() => select(item.id)}
            >
              <span>{item.name[lang]}</span>
              <b>{amount(size, item.unit, lang)}</b>
            </button>
          </li>
        ))}
      </ul>
      {day === 0 && !approved && (
        <button type="button" className="desk-main" onClick={() => send({ type: "approve" })}>
          {t.approve(dollars(cost(orders)))}
        </button>
      )}
      {day === 0 && approved && (
        <p className="desk-ordered" role="status">
          <b>✓ {t.ordered}</b>
          <button type="button" className="desk-link" onClick={() => send({ type: "undoApprove" })}>
            {t.undo}
          </button>
        </p>
      )}
    </div>
  );
  const later = plan.byDay.filter(({ day }) => day >= 7);
  return (
    <div className="desk-say desk-order-list">
      <h2>{t.list}</h2>
      {plan.byDay.filter(({ day }) => day < 7).map(group)}
      {later.length > 0 && (
        <details>
          <summary>{t.nextWeek}</summary>
          {later.map(group)}
        </details>
      )}
      <p>{t.asks}</p>
    </div>
  );
}

/* ---------- How long each item lasts ---------- */

/** A day turns yellow as soon as what is on hand is not enough. */
const lookOf = (d: Day) => (d.short > 0 ? "is-short" : d.ordered > 0 ? "is-ordered" : "is-have");

function Timeline({ s, t, lang, items, selected, select }: Shared & Pick & { items: ItemPlan[] }) {
  const days = Array.from({ length: s.period }, (_, i) => i);
  const columns = { gridTemplateColumns: `repeat(${s.period}, minmax(0, 1fr))` };
  return (
    <div className="desk-wide">
      <h2 className="desk-chart-title">{t.lasts}</h2>
      <Key t={t} short={items.some((p) => p.days.some((d) => d.short > 0))} dot />
      <div className="desk-days" style={columns} aria-hidden="true">
        {days.map((day) => (
          <DayLabel key={day} day={day} lang={lang} />
        ))}
      </div>
      <ul>
        {items.map(({ item, days: list, orders, runsOut }) => (
          <li key={item.id}>
            <button
              type="button"
              className="desk-lasts"
              aria-pressed={item.id === selected}
              onClick={() => select(item.id)}
            >
              <span>{item.name[lang]}</span>
              {runsOut !== undefined && (
                <span className="desk-unseen">{t.why(dayName(runsOut, lang), item.lead)}</span>
              )}
              <span className="desk-cells" style={columns} aria-hidden="true">
                {list.map((d, day) => (
                  // Days never reorder, so the day number is a stable key.
                  <i key={day} className={lookOf(d)}>
                    {orders.some((o) => o.day === day) && <b />}
                  </i>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DayLabel({ day, lang }: { day: number; lang: Lang }) {
  return (
    <span aria-hidden="true">
      {dayLetter(day, lang)}
      <br />
      {dayDate(day)}
    </span>
  );
}

function Key({ t, short, dot }: { t: OrderText; short: boolean; dot?: boolean }) {
  return (
    <ul className="desk-key">
      <li>
        <i className="is-have" />
        {t.have}
      </li>
      <li>
        <i className="is-ordered" />
        {t.toOrder}
      </li>
      {short && (
        <li>
          <i className="is-short" />
          {t.short}
        </li>
      )}
      {dot && (
        <li>
          <i className="is-have">
            <b />
          </i>
          {t.orderBy}
        </li>
      )}
    </ul>
  );
}

/* ---------- One item ---------- */

function Detail({ s, t, lang, plan, send }: Shared & { plan: ItemPlan; send: Send }) {
  const { item, orders, runsOut, suggested } = plan;
  const [order, ...later] = orders;
  const show = (n: number) => amount(oneDecimal(n), item.unit, lang);
  const fixed = s.approved.includes(item.id);
  const shortDay = plan.days.findIndex((d) => d.short > 0);
  const facts: [string, string][] = [
    [t.weekly, show(plan.weekly)],
    [t.booked, item.booked ? `+ ${show(item.booked.amount)}` : "0"],
    [t.have, show(item.onHand)],
  ];
  return (
    <>
      <div className="desk-say">
        <p className="desk-item">{item.name[lang]}</p>
        <h2 aria-live="polite">{headline(plan, t, lang)}</h2>
        {runsOut !== undefined && <p>{t.why(dayName(runsOut, lang), item.lead)}</p>}
        {shortDay >= 0 && <p className="desk-warn">{t.notEnough(dayName(shortDay, lang))}</p>}
        {plan.tooMuch && <p className="desk-warn">{t.tooMuch}</p>}
        {order && order.amount !== suggested && (
          <p>{t.suggests(amount(suggested, item.unit, lang))}</p>
        )}
        <dl className="desk-facts">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {later.length > 0 && (
          <p>
            {t.then}:{" "}
            {later
              .map((o) => `${amount(o.amount, item.unit, lang)} (${dayName(o.day, lang)})`)
              .join(", ")}
          </p>
        )}
        {fixed ? (
          <p>
            <b>✓ {t.ordered}</b>
          </p>
        ) : (
          order && (
            <div className="desk-buttons">
              <button
                type="button"
                disabled={order.amount <= item.step}
                onClick={() => send({ type: "change", id: item.id, by: -1 })}
              >
                − {t.less}
              </button>
              <button type="button" onClick={() => send({ type: "change", id: item.id, by: 1 })}>
                + {t.more}
              </button>
            </div>
          )
        )}
      </div>
      <div className="desk-papers" style={{ background: GROUNDS[ITEMS.indexOf(item)] }}>
        <DailyChart s={s} t={t} lang={lang} plan={plan} />
        {item.note && (
          <div className="desk-slip desk-wide">
            <p className="desk-source">{t.note}</p>
            <p className="desk-hand" lang="es">
              {item.note.text.es} <span>{item.note.by}</span>
            </p>
            {lang !== "es" && <p className="desk-translated">{item.note.text[lang]}</p>}
            {item.party !== undefined && (
              <p className="desk-party">
                {s.countParty ? t.partyCounted : t.partySkipped}{" "}
                <button
                  type="button"
                  className="desk-link"
                  onClick={() => send({ type: "toggle", what: "countParty" })}
                >
                  {s.countParty ? t.skipParty : t.countParty}
                </button>
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
}

function reasons(day: number, item: Item, s: PlanState, t: OrderText): string {
  return [
    s.game && day === GAME_DAY && t.gameShort,
    s.rain && RAIN_DAYS.includes(day) && t.rainShort,
    item.booked?.day === day && t.booked,
  ]
    .filter(Boolean)
    .join(". ");
}

/** Hover, tap or tab to a day to read it. Until then it explains the busiest one. */
function DailyChart({ s, t, lang, plan }: Shared & { plan: ItemPlan }) {
  const [looking, setLooking] = useState<number | null>(null);
  const { item, days } = plan;
  const top = Math.max(...days.map((d) => d.need));
  const busiest = days.findIndex((d) => d.need === top);
  const day = looking !== null && looking < days.length ? looking : busiest;
  const words = (i: number) => {
    const why = reasons(i, item, s, t);
    const need = amount(oneDecimal(days[i].need), item.unit, lang);
    return `${dayName(i, lang)}: ${need}${why && `. ${why}`}`;
  };
  return (
    <div className="desk-wide">
      <h3 className="desk-chart-title">{t.chart}</h3>
      <p className="desk-readout">{words(day)}</p>
      <ol className="desk-daily" onMouseLeave={() => setLooking(null)}>
        {days.map((d, i) => (
          <li key={i}>
            <button
              type="button"
              className={i === day ? "is-looking" : undefined}
              onMouseEnter={() => setLooking(i)}
              onFocus={() => setLooking(i)}
              onClick={() => setLooking(i)}
            >
              <span className="desk-unseen">{words(i)}</span>
              <span className="desk-bar-space">
                {(["short", "ordered", "have"] as const).map(
                  (part) =>
                    d[part] > 0 && (
                      <i
                        key={part}
                        className={`is-${part}`}
                        style={{ height: `${(d[part] / top) * 100}%` }}
                      />
                    ),
                )}
              </span>
              <DayLabel day={i} lang={lang} />
            </button>
          </li>
        ))}
      </ol>
      <Key t={t} short={days.some((d) => d.short > 0)} />
    </div>
  );
}

function HowItWorks({ t }: { t: OrderText }) {
  return (
    <details className="desk-how">
      <summary>{t.how}</summary>
      <div className="desk-split">
        {t.split.map(([who, what]) => (
          <div key={who}>
            <h3>{who}</h3>
            <p>{what}</p>
          </div>
        ))}
      </div>
      <h3>{t.real}</h3>
      <p>{t.realBody}</p>
    </details>
  );
}
