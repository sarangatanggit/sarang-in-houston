import type { Lang } from "../lang.ts";
import { TODAY } from "./items.ts";

const en = {
  title: "What to order",
  intro: "Don't run out. Don't throw food away.",
  sample: "Sample business. No live AI yet.",
  today: "Today",

  period: { 7: "This week", 14: "Next 2 weeks" },
  coming: "Coming up?",
  game: "Rockets game Friday",
  rain: "Rainy weekend",

  orderToday: "Order today",
  runsOutFirst: "Runs out first",
  total: "Total",

  lasts: "How long food lasts",
  have: "Have now",
  toOrder: "From new orders",
  short: "Not enough",
  orderBy: "Order by",

  list: "Order list",
  by: (day: string) => `By ${day}`,
  approve: (cost: string) => `Yes, order these: ${cost}`,
  ordered: "Ordered",
  undo: "Undo",
  nextWeek: "Next week",
  asks: "AI asks you before every order.",

  headToday: (amount: string) => `Order ${amount} today`,
  headBy: (amount: string, day: string) => `Order ${amount} by ${day}`,
  headNone: "Nothing to order",
  why: (day: string, wait: number) =>
    `Runs out ${day}. Delivery takes ${wait === 1 ? "1 day" : `${wait} days`}.`,
  then: "Then",
  less: "Less",
  more: "More",
  suggests: (amount: string) => `AI suggested ${amount}.`,
  tooMuch: "Too much. Some may go bad.",
  notEnough: (day: string) => `Not enough for ${day}.`,

  weekly: "Normal week",
  booked: "Customer orders",
  chart: "Needed each day",
  gameShort: "Rockets game",
  rainShort: "Rain",
  note: "Kitchen note",
  partySkipped: "AI left out the wedding week.",
  partyCounted: "The wedding week is counted.",
  countParty: "Count it",
  skipParty: "Leave it out",

  how: "How it's built",
  split: [
    ["AI reads", "Sales, customer orders and kitchen notes, in any language."],
    ["Simple math", "What you need each day, minus what you have. No AI in this step."],
    ["The owner decides", "Change any amount. Nothing is ordered until you say yes."],
  ],
  real: "What's real here",
  realBody:
    "The math really works, so your changes move the days and amounts. The business and its numbers are made up. No order is sent. Live AI is not connected yet.",
};

export type OrderText = typeof en;

const es: OrderText = {
  title: "Qué pedir",
  intro: "Que no falte. Que no se tire comida.",
  sample: "Negocio de ejemplo. Todavía sin IA en vivo.",
  today: "Hoy",

  period: { 7: "Esta semana", 14: "Próximas 2 semanas" },
  coming: "¿Qué viene?",
  game: "Juego de los Rockets el viernes",
  rain: "Fin de semana con lluvia",

  orderToday: "Pedir hoy",
  runsOutFirst: "Se acaba primero",
  total: "Total",

  lasts: "Cuánto dura la comida",
  have: "Hay ahora",
  toOrder: "De pedidos nuevos",
  short: "No alcanza",
  orderBy: "Pedir a más tardar",

  list: "Lista de pedidos",
  by: (day) => `Para el ${day}`,
  approve: (cost) => `Sí, pedir esto: ${cost}`,
  ordered: "Pedido",
  undo: "Deshacer",
  nextWeek: "La próxima semana",
  asks: "La IA te pregunta antes de cada pedido.",

  headToday: (amount) => `Pide ${amount} hoy`,
  headBy: (amount, day) => `Pide ${amount} a más tardar el ${day}`,
  headNone: "Nada que pedir",
  why: (day, wait) =>
    `Se acaba el ${day}. La entrega tarda ${wait === 1 ? "1 día" : `${wait} días`}.`,
  then: "Después",
  less: "Menos",
  more: "Más",
  suggests: (amount) => `La IA sugirió ${amount}.`,
  tooMuch: "Es demasiado. Se puede echar a perder.",
  notEnough: (day) => `No alcanza para el ${day}.`,

  weekly: "Semana normal",
  booked: "Pedidos de clientes",
  chart: "Lo que necesitas cada día",
  gameShort: "Juego de los Rockets",
  rainShort: "Lluvia",
  note: "Nota de cocina",
  partySkipped: "La IA no contó la semana de la boda.",
  partyCounted: "La semana de la boda sí cuenta.",
  countParty: "Contarla",
  skipParty: "No contarla",

  how: "Cómo está hecho",
  split: [
    ["La IA lee", "Ventas, pedidos de clientes y notas de cocina, en cualquier idioma."],
    ["Cuentas sencillas", "Lo que necesitas cada día, menos lo que hay. Aquí no hay IA."],
    ["El dueño decide", "Cambia cualquier cantidad. Nada se pide hasta que digas que sí."],
  ],
  real: "Qué es real aquí",
  realBody:
    "Las cuentas funcionan de verdad, así que tus cambios mueven los días y las cantidades. El negocio y sus números son inventados. No se envía ningún pedido. Todavía no hay IA en vivo.",
};

const vi: OrderText = {
  title: "Cần đặt gì",
  intro: "Không để hết hàng. Không bỏ phí đồ ăn.",
  sample: "Tiệm mẫu. Chưa kết nối AI thật.",
  today: "Hôm nay",

  period: { 7: "Tuần này", 14: "2 tuần tới" },
  coming: "Sắp tới có gì?",
  game: "Trận Rockets thứ Sáu",
  rain: "Cuối tuần mưa",

  orderToday: "Đặt hôm nay",
  runsOutFirst: "Hết trước tiên",
  total: "Tổng",

  lasts: "Đồ ăn đủ đến khi nào",
  have: "Đang có",
  toOrder: "Từ đơn mới",
  short: "Không đủ",
  orderBy: "Hạn đặt",

  list: "Danh sách đặt hàng",
  by: (day) => `Trước hết ${day}`,
  approve: (cost) => `Đồng ý, đặt: ${cost}`,
  ordered: "Đã đặt",
  undo: "Hoàn tác",
  nextWeek: "Tuần sau",
  asks: "AI luôn hỏi bạn trước khi đặt.",

  headToday: (amount) => `Đặt ${amount} hôm nay`,
  headBy: (amount, day) => `Đặt ${amount}, hạn là ${day}`,
  headNone: "Không cần đặt",
  why: (day, wait) => `Sẽ hết vào ${day}. Giao hàng mất ${wait} ngày.`,
  then: "Sau đó",
  less: "Bớt",
  more: "Thêm",
  suggests: (amount) => `AI đề nghị ${amount}.`,
  tooMuch: "Nhiều quá. Có thể bị hỏng.",
  notEnough: (day) => `Không đủ cho ${day}.`,

  weekly: "Tuần bình thường",
  booked: "Khách đã đặt",
  chart: "Cần mỗi ngày",
  gameShort: "Trận Rockets",
  rainShort: "Mưa",
  note: "Ghi chú của bếp",
  partySkipped: "AI không tính tuần có đám cưới.",
  partyCounted: "Đang tính cả tuần có đám cưới.",
  countParty: "Tính tuần đó",
  skipParty: "Đừng tính",

  how: "Cách làm ra",
  split: [
    ["AI đọc", "Doanh số, đơn của khách và ghi chú của bếp, bằng mọi ngôn ngữ."],
    ["Phép tính đơn giản", "Lượng cần mỗi ngày, trừ hàng đang có. Không dùng AI."],
    ["Chủ tiệm quyết định", "Đổi số lượng tùy ý. Bạn đồng ý thì mới đặt."],
  ],
  real: "Điều gì là thật",
  realBody:
    "Phép tính chạy thật, nên thay đổi của bạn làm đổi ngày và số lượng. Tiệm và các con số đều là ví dụ. Không có đơn nào được gửi đi. Chưa kết nối AI thật.",
};

export const ORDER_TEXT: Record<Lang, OrderText> = { en, es, vi };

const LETTERS: Record<Lang, string[]> = {
  en: ["M", "T", "W", "T", "F", "S", "S"],
  es: ["L", "M", "M", "J", "V", "S", "D"],
  vi: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"],
};

const dateOf = (day: number) => new Date(TODAY.year, TODAY.month, TODAY.date + day);

/** "Friday 8", in the visitor's language. Vietnamese writes the month too. */
export function dayName(day: number, lang: Lang): string {
  const name = dateOf(day).toLocaleDateString(lang, { weekday: "long" });
  const date = dateOf(day).getDate();
  return lang === "vi"
    ? `${name.replace("Thứ", "thứ")} ${date}/${TODAY.month + 1}`
    : `${name} ${date}`;
}

export const dayLetter = (day: number, lang: Lang) => LETTERS[lang][day % 7];
export const dayDate = (day: number) => dateOf(day).getDate();
