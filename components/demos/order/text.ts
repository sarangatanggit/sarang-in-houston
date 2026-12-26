import type { Lang } from "../lang.ts";
import type { Event } from "./items.ts";

const en = {
  title: "Next week's order",
  intro: "Don't run out. Don't throw food away.",
  sample: "Sample business. No live AI yet.",
  itemOf: (n: number, total: number) => `Item ${n} of ${total}`,

  ask: "Anything special next week?",
  events: { game: "Rockets game", rain: "Lots of rain", none: "Nothing special" } as Record<
    Event,
    string
  >,
  effects: {
    game: "Rockets game: a little more.",
    rain: "Rain: a little less.",
    none: "",
  } as Record<Event, string>,

  orderAsk: (amount: string) => `Order ${amount}?`,
  order: (amount: string) => `Order ${amount}`,
  less: "Less",
  more: "More",
  skipParty: "That was a party. Skip that week.",
  skipped: "Party week skipped.",
  weekly: "Each week",
  booked: "Customer orders",
  onHand: "Have now",

  chart: "Used each week",
  next: "Next",
  note: "Kitchen note",
  soFar: "This order",
  total: "Total",

  result: "How the week went",
  leftOver: "Left over",
  ranOut: "Ran out",
  yours: "This order",
  repeat: "Same as last week",
  perfect: "Just right",
  partyMissed: "Too many tortillas. Week 3 was a wedding.",
  partyFix: "Skip party weeks from now on",
  partyLearned: "Learned: skip party weeks.",
  letIt: (items: string) => `It got these right: ${items}. Let AI order them next time?`,
  yes: "Yes",
  no: "Keep asking me",

  doneAlone: "Next time, AI orders those. You see the list first.",
  doneAsk: "Next time, AI asks you about everything.",
  done: "All done",
  restart: "Start over",

  how: "How it's built",
  split: [
    ["AI reads", "Sales, customer orders and kitchen notes, in any language."],
    ["Simple math", "Weekly use, plus customer orders, minus what you have. No AI in this step."],
    ["The owner decides", "You know about the game, the rain and the wedding. It learns from you."],
  ],
  real: "What's real here",
  realBody:
    "The math really works, so your answers change the result. The business, its sales and the week that follows are made up. Live AI is not connected yet.",
};

export type OrderText = typeof en;

const es: OrderText = {
  title: "El pedido de la semana",
  intro: "Que no falte. Que no se tire comida.",
  sample: "Negocio de ejemplo. Todavía sin IA en vivo.",
  itemOf: (n, total) => `Producto ${n} de ${total}`,

  ask: "¿Hay algo especial la próxima semana?",
  events: { game: "Juego de los Rockets", rain: "Mucha lluvia", none: "Nada especial" },
  effects: { game: "Juego de los Rockets: un poco más.", rain: "Lluvia: un poco menos.", none: "" },

  orderAsk: (amount) => `¿Pedir ${amount}?`,
  order: (amount) => `Pedir ${amount}`,
  less: "Menos",
  more: "Más",
  skipParty: "Eso fue una fiesta. No cuentes esa semana.",
  skipped: "Sin contar la semana de la fiesta.",
  weekly: "Por semana",
  booked: "Pedidos de clientes",
  onHand: "Hay ahora",

  chart: "Usado por semana",
  next: "Próx.",
  note: "Nota de cocina",
  soFar: "Este pedido",
  total: "Total",

  result: "Así salió la semana",
  leftOver: "Sobró",
  ranOut: "Se acabó",
  yours: "Este pedido",
  repeat: "Igual que la semana pasada",
  perfect: "Justo",
  partyMissed: "Sobraron tortillas. La semana 3 hubo una boda.",
  partyFix: "No contar semanas de fiesta",
  partyLearned: "Aprendió a no contar las fiestas.",
  letIt: (items) => `Acertó con: ${items}. ¿Que la IA los pida la próxima vez?`,
  yes: "Sí",
  no: "Sigue preguntándome",

  doneAlone: "La próxima vez, la IA pide esos. Tú ves la lista primero.",
  doneAsk: "La próxima vez, la IA te pregunta todo.",
  done: "Listo",
  restart: "Empezar de nuevo",

  how: "Cómo está hecho",
  split: [
    ["La IA lee", "Ventas, pedidos de clientes y notas de cocina, en cualquier idioma."],
    ["Cuentas sencillas", "Lo que usas por semana, más pedidos, menos lo que hay. Aquí no hay IA."],
    ["El dueño decide", "Tú sabes del juego, la lluvia y la boda. La IA aprende de ti."],
  ],
  real: "Qué es real aquí",
  realBody:
    "Las cuentas funcionan de verdad, así que tus respuestas cambian el resultado. El negocio, sus ventas y la semana que sigue son inventados. Todavía no hay IA en vivo.",
};

const vi: OrderText = {
  title: "Đặt hàng tuần tới",
  intro: "Không để hết hàng. Không bỏ phí đồ ăn.",
  sample: "Tiệm mẫu. Chưa kết nối AI thật.",
  itemOf: (n, total) => `Món ${n}/${total}`,

  ask: "Tuần tới có gì đặc biệt không?",
  events: { game: "Trận Rockets", rain: "Mưa nhiều", none: "Không có gì" },
  effects: { game: "Trận Rockets: thêm một chút.", rain: "Mưa: bớt một chút.", none: "" },

  orderAsk: (amount) => `Đặt ${amount}?`,
  order: (amount) => `Đặt ${amount}`,
  less: "Bớt",
  more: "Thêm",
  skipParty: "Đó là tiệc. Đừng tính tuần đó.",
  skipped: "Không tính tuần có tiệc.",
  weekly: "Mỗi tuần",
  booked: "Khách đã đặt",
  onHand: "Đang có",

  chart: "Đã dùng mỗi tuần",
  next: "Tới",
  note: "Ghi chú của bếp",
  soFar: "Đơn này",
  total: "Tổng",

  result: "Tuần đó ra sao",
  leftOver: "Còn dư",
  ranOut: "Hết hàng",
  yours: "Đơn này",
  repeat: "Giống tuần trước",
  perfect: "Vừa đủ",
  partyMissed: "Dư bánh tortilla. Tuần 3 có đám cưới.",
  partyFix: "Từ nay không tính tuần có tiệc",
  partyLearned: "AI đã học: không tính tuần có tiệc.",
  letIt: (items) => `AI đúng với: ${items}. Lần sau để AI tự đặt nhé?`,
  yes: "Đồng ý",
  no: "Cứ hỏi tôi",

  doneAlone: "Lần sau AI đặt các món đó. Bạn xem danh sách trước.",
  doneAsk: "Lần sau AI hỏi bạn mọi món.",
  done: "Xong",
  restart: "Làm lại",

  how: "Cách làm ra",
  split: [
    ["AI đọc", "Doanh số, đơn của khách và ghi chú của bếp, bằng mọi ngôn ngữ."],
    [
      "Phép tính đơn giản",
      "Lượng dùng mỗi tuần, cộng đơn của khách, trừ hàng đang có. Không dùng AI.",
    ],
    ["Chủ tiệm quyết định", "Bạn biết về trận đấu, cơn mưa và đám cưới. AI học từ bạn."],
  ],
  real: "Điều gì là thật",
  realBody:
    "Phép tính chạy thật, nên câu trả lời của bạn làm thay đổi kết quả. Tiệm, doanh số và tuần tiếp theo đều là ví dụ. Chưa kết nối AI thật.",
};

export const ORDER_TEXT: Record<Lang, OrderText> = { en, es, vi };
