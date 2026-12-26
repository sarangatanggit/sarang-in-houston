import type { Kind } from "./engine";

/** Every word the owner sees, kept short on purpose. */

export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "vi", name: "Tiếng Việt" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];

const en = {
  title: "Friday bills",
  intro: "You run a taqueria. AI read the bills. You decide.",
  sample: "Sample business. No live AI yet.",
  billOf: (n: number, total: number) => `Bill ${n} of ${total}`,
  undo: "Undo",
  listen: "Listen",

  payAsk: (amount: string) => `Pay ${amount}?`,
  pay: (amount: string) => `Pay ${amount}`,
  notRight: "Not right",
  wait: "Wait",
  payAll: (amount: string) => `Pay all ${amount}`,
  useScale: (amount: string) => `Pay ${amount}. Always use our scale.`,
  usedScale: "Used your scale.",
  overLimit: (limit: string) => `Over your ${limit} limit, so I'm asking.`,

  billed: "Billed",
  arrived: "Arrived",
  ordered: "Ordered",
  agreed: "Agreed",
  takenOff: "Taken off",
  count: "Count",
  price: "Price",
  bank: "Bank",

  message: "Message to supplier",
  wePay: (amount: string) => `We're paying ${amount}.`,
  sentInEnglish: "",

  offer: "Pay matching bills for you?",
  offerBody: (n: number) => `${n} in a row were right. You set the limit.`,
  upTo: (limit: string) => `Up to ${limit}`,
  keepAsking: "Keep asking me",

  paidIt: (amount: string) => `Paid ${amount}`,
  paidWhy: (limit: string) => `It matched. Under your ${limit} limit.`,
  next: "Next",
  cancelIt: "Cancel it. Ask me first.",

  wrong: "I was wrong",
  wrongBody: (weight: string) =>
    `Your scale says ${weight}. The bill is right. No money has left yet.`,
  payAnyway: (amount: string) => `Pay ${amount} anyway`,

  newBank: "Stop. New bank account.",
  newBankBody: "Could be a scam. Call the number you know.",
  willCall: "I'll call",
  payIt: "Pay it",
  callFirst: "Call first",
  callFirstBody: "I never pay a new account without a call.",
  onFile: "On file",
  thisBill: "This bill",

  invoice: "Invoice",
  slip: "Kitchen note",
  order: "Your order",

  alone: "When can AI pay alone?",
  aloneRule: (n: number) => `Say yes ${n} times in a row, and it offers to pay alone.`,
  kinds: {
    match: "All match",
    count: "Wrong count",
    price: "Wrong price",
    bank: "New bank",
  } as Record<Kind, string>,
  alwaysYou: "Always you",
  streak: (n: number, total: number) => `${n} of ${total}`,
  stop: "Stop",

  done: "All done",
  you: "You decided",
  ai: "AI alone",
  paid: "Paid",
  held: "Waiting",
  learned: "It learned: use your scale.",
  notLearned: "It still gets meat weights wrong.",
  restart: "Start over",

  how: "How it decided",
  aiReads: "AI reads",
  mathCheck: "Math check",
  rule: "Rule",
  asksYou: "Asks you",
};

export type Text = typeof en;

const es: Text = {
  title: "Facturas del viernes",
  intro: "Tienes una taquería. La IA leyó las facturas. Tú decides.",
  sample: "Negocio de ejemplo. Todavía sin IA en vivo.",
  billOf: (n, total) => `Factura ${n} de ${total}`,
  undo: "Deshacer",
  listen: "Escuchar",

  payAsk: (amount) => `¿Pagar ${amount}?`,
  pay: (amount) => `Pagar ${amount}`,
  notRight: "No está bien",
  wait: "Esperar",
  payAll: (amount) => `Pagar todo: ${amount}`,
  useScale: (amount) => `Pagar ${amount}. Siempre usa nuestra báscula.`,
  usedScale: "Usé tu báscula.",
  overLimit: (limit) => `Pasa de tu límite de ${limit}. Por eso pregunto.`,

  billed: "Cobrado",
  arrived: "Llegó",
  ordered: "Pedido",
  agreed: "Acordado",
  takenOff: "Descuento",
  count: "Cantidad",
  price: "Precio",
  bank: "Banco",

  message: "Mensaje al proveedor",
  wePay: (amount) => `Pagamos ${amount}.`,
  sentInEnglish: "Se envía en inglés.",

  offer: "¿Pago yo las que coinciden?",
  offerBody: (n) => `${n} seguidas estuvieron bien. Tú pones el límite.`,
  upTo: (limit) => `Hasta ${limit}`,
  keepAsking: "Sigue preguntándome",

  paidIt: (amount) => `Pagué ${amount}`,
  paidWhy: (limit) => `Todo coincide. No pasa de tu límite de ${limit}.`,
  next: "Siguiente",
  cancelIt: "Cancélalo. Pregúntame primero.",

  wrong: "Me equivoqué",
  wrongBody: (weight) =>
    `Tu báscula dice ${weight}. La factura está bien. El dinero todavía no ha salido.`,
  payAnyway: (amount) => `Pagar ${amount} de todos modos`,

  newBank: "Alto. Cuenta de banco nueva.",
  newBankBody: "Puede ser un fraude. Llama al número que ya tienes.",
  willCall: "Yo llamo",
  payIt: "Pagar",
  callFirst: "Llama primero",
  callFirstBody: "Nunca pago a una cuenta nueva sin una llamada.",
  onFile: "Guardada",
  thisBill: "Esta factura",

  invoice: "Factura",
  slip: "Nota de cocina",
  order: "Tu pedido",

  alone: "¿Cuándo puede pagar sola la IA?",
  aloneRule: (n) => `Dile que sí ${n} veces seguidas y se ofrece a pagar sola.`,
  kinds: {
    match: "Todo coincide",
    count: "Cantidad mal",
    price: "Precio mal",
    bank: "Banco nuevo",
  },
  alwaysYou: "Siempre tú",
  streak: (n, total) => `${n} de ${total}`,
  stop: "Quitar",

  done: "Listo",
  you: "Decidiste tú",
  ai: "La IA sola",
  paid: "Pagado",
  held: "En espera",
  learned: "Aprendió a usar tu báscula.",
  notLearned: "Todavía se equivoca con el peso de la carne.",
  restart: "Empezar de nuevo",

  how: "Cómo decidió",
  aiReads: "La IA lee",
  mathCheck: "Las cuentas",
  rule: "Regla",
  asksYou: "Pregunta",
};

const vi: Text = {
  title: "Hóa đơn thứ Sáu",
  intro: "Bạn có một tiệm taco. AI đã đọc hóa đơn. Bạn quyết định.",
  sample: "Tiệm mẫu. Chưa kết nối AI thật.",
  billOf: (n, total) => `Hóa đơn ${n}/${total}`,
  undo: "Hoàn tác",
  listen: "Nghe",

  payAsk: (amount) => `Trả ${amount}?`,
  pay: (amount) => `Trả ${amount}`,
  notRight: "Chưa đúng",
  wait: "Chờ đã",
  payAll: (amount) => `Trả đủ ${amount}`,
  useScale: (amount) => `Trả ${amount}. Luôn theo cân của tiệm.`,
  usedScale: "Đã theo cân của tiệm.",
  overLimit: (limit) => `Vượt mức ${limit} của bạn, nên tôi hỏi.`,

  billed: "Tính tiền",
  arrived: "Đã nhận",
  ordered: "Đã đặt",
  agreed: "Đã thỏa thuận",
  takenOff: "Trừ đi",
  count: "Số lượng",
  price: "Giá",
  bank: "Ngân hàng",

  message: "Tin nhắn cho nhà cung cấp",
  wePay: (amount) => `Chúng tôi trả ${amount}.`,
  sentInEnglish: "Gửi bằng tiếng Anh.",

  offer: "Để tôi trả các hóa đơn khớp nhé?",
  offerBody: (n) => `Đúng ${n} lần liên tiếp. Bạn đặt giới hạn.`,
  upTo: (limit) => `Tối đa ${limit}`,
  keepAsking: "Cứ hỏi tôi",

  paidIt: (amount) => `Đã trả ${amount}`,
  paidWhy: (limit) => `Khớp hết. Không quá mức ${limit} của bạn.`,
  next: "Tiếp theo",
  cancelIt: "Hủy đi. Hỏi tôi trước.",

  wrong: "Tôi đã sai",
  wrongBody: (weight) => `Cân của bạn ghi ${weight}. Hóa đơn đúng. Tiền chưa chuyển đi.`,
  payAnyway: (amount) => `Vẫn trả ${amount}`,

  newBank: "Dừng lại. Tài khoản ngân hàng mới.",
  newBankBody: "Có thể là lừa đảo. Hãy gọi số bạn đã có.",
  willCall: "Tôi sẽ gọi",
  payIt: "Cứ trả",
  callFirst: "Gọi trước đã",
  callFirstBody: "Tôi không bao giờ trả vào tài khoản mới khi chưa gọi.",
  onFile: "Đã lưu",
  thisBill: "Hóa đơn này",

  invoice: "Hóa đơn",
  slip: "Ghi chú của bếp",
  order: "Đơn đặt hàng",

  alone: "Khi nào AI được tự trả?",
  aloneRule: (n) => `Đồng ý ${n} lần liên tiếp, AI sẽ đề nghị tự trả.`,
  kinds: {
    match: "Khớp hết",
    count: "Sai số lượng",
    price: "Sai giá",
    bank: "Tài khoản mới",
  },
  alwaysYou: "Luôn là bạn",
  streak: (n, total) => `${n}/${total}`,
  stop: "Dừng",

  done: "Xong",
  you: "Bạn quyết định",
  ai: "AI tự trả",
  paid: "Đã trả",
  held: "Đang chờ",
  learned: "AI đã học: theo cân của tiệm.",
  notLearned: "AI vẫn còn sai về cân thịt.",
  restart: "Làm lại",

  how: "AI quyết định thế nào",
  aiReads: "AI đọc",
  mathCheck: "Phép tính",
  rule: "Quy tắc",
  asksYou: "Hỏi bạn",
};

export const TEXT: Record<Lang, Text> = { en, es, vi };

const UNITS: Record<Lang, Record<string, [one: string, many: string]>> = {
  en: { case: ["case", "cases"], box: ["box", "boxes"], bag: ["bag", "bags"] },
  es: { case: ["caja", "cajas"], box: ["caja", "cajas"], bag: ["bolsa", "bolsas"] },
  vi: { case: ["thùng", "thùng"], box: ["hộp", "hộp"], bag: ["bao", "bao"] },
};

export function amount(n: number, unit: string, lang: Lang): string {
  const names = UNITS[lang][unit];
  return `${n} ${names ? names[n === 1 ? 0 : 1] : unit}`;
}
