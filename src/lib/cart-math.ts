/**
 * Regras de preço da loja (valores sempre em centavos).
 * Mantidas em funções puras para serem testadas e reaproveitadas no servidor
 * quando o gateway de pagamento for integrado.
 */

export const FREE_SHIPPING_THRESHOLD = 19900;
export const PIX_DISCOUNT_RATE = 0.05;
export const MAX_INSTALLMENTS = 6;
export const MIN_INSTALLMENT = 2000;

export type PaymentMethod = "pix" | "cartao" | "boleto";

export type PricedLine = { unitPrice: number; qty: number };

export function subtotalOf(lines: PricedLine[]): number {
  return lines.reduce((sum, line) => sum + line.unitPrice * line.qty, 0);
}

export function itemCountOf(lines: PricedLine[]): number {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

type CouponRule = { rate: number; label: string; minItems?: number; minSubtotal?: number };

export const COUPONS: Record<string, CouponRule> = {
  SEKAI10: { rate: 0.1, label: "10% de desconto na primeira compra" },
  MEUKIT10: { rate: 0.1, label: "10% de desconto no kit (3 itens ou mais)", minItems: 3 },
  VOLTAASAULAS: { rate: 0.15, label: "15% em compras acima de R$ 250", minSubtotal: 25000 },
};

export type CouponResult =
  | { ok: true; code: string; label: string; discount: number }
  | { ok: false; reason: string };

export function evaluateCoupon(rawCode: string, lines: PricedLine[]): CouponResult {
  const code = rawCode.trim().toUpperCase();
  const rule = COUPONS[code];
  if (!code) return { ok: false, reason: "Digite um cupom." };
  if (!rule) return { ok: false, reason: "Cupom inválido ou expirado." };
  const subtotal = subtotalOf(lines);
  if (rule.minItems && itemCountOf(lines) < rule.minItems) {
    return { ok: false, reason: `Este cupom vale para ${rule.minItems} itens ou mais.` };
  }
  if (rule.minSubtotal && subtotal < rule.minSubtotal) {
    return { ok: false, reason: "O valor mínimo para este cupom não foi atingido." };
  }
  return { ok: true, code, label: rule.label, discount: Math.round(subtotal * rule.rate) };
}

export type ShippingResult =
  | { ok: true; price: number; days: number; region: string; free: boolean }
  | { ok: false; reason: string };

const REGIONS: Record<string, { region: string; price: number; days: number }> = {
  "0": { region: "São Paulo", price: 1490, days: 3 },
  "1": { region: "São Paulo", price: 1490, days: 4 },
  "2": { region: "Rio de Janeiro e Espírito Santo", price: 1890, days: 5 },
  "3": { region: "Minas Gerais", price: 1890, days: 5 },
  "4": { region: "Bahia e Sergipe", price: 2790, days: 8 },
  "5": { region: "Nordeste", price: 2790, days: 9 },
  "6": { region: "Norte e Nordeste", price: 3290, days: 11 },
  "7": { region: "Centro-Oeste", price: 2490, days: 7 },
  "8": { region: "Paraná e Santa Catarina", price: 2290, days: 6 },
  "9": { region: "Rio Grande do Sul", price: 2290, days: 7 },
};

/** Frete por região do CEP; grátis quando o valor (já com cupom) atinge o mínimo. */
export function shippingFor(cep: string, amountAfterDiscount: number): ShippingResult {
  const digits = cep.replace(/\D/g, "");
  if (digits.length !== 8) return { ok: false, reason: "Informe um CEP com 8 dígitos." };
  const info = REGIONS[digits.charAt(0)];
  if (!info) return { ok: false, reason: "CEP não atendido." };
  const free = amountAfterDiscount >= FREE_SHIPPING_THRESHOLD;
  return { ok: true, price: free ? 0 : info.price, days: info.days, region: info.region, free };
}

/** Parcelamento sem juros: até 6x, com parcela mínima de R$ 20. */
export function installmentsFor(total: number): { count: number; value: number } {
  const count = Math.max(1, Math.min(MAX_INSTALLMENTS, Math.floor(total / MIN_INSTALLMENT)));
  return { count, value: Math.round(total / count) };
}

export function pixPriceOf(total: number): number {
  return Math.round(total * (1 - PIX_DISCOUNT_RATE));
}

export type Totals = {
  subtotal: number;
  itemCount: number;
  coupon: CouponResult | null;
  discount: number;
  shipping: ShippingResult | null;
  shippingPrice: number;
  pixDiscount: number;
  total: number;
};

export function computeTotals(input: {
  lines: PricedLine[];
  couponCode?: string | null;
  cep?: string | null;
  payment?: PaymentMethod;
}): Totals {
  const subtotal = subtotalOf(input.lines);
  const coupon = input.couponCode ? evaluateCoupon(input.couponCode, input.lines) : null;
  const discount = coupon?.ok ? coupon.discount : 0;
  const afterDiscount = subtotal - discount;
  const shipping = input.cep ? shippingFor(input.cep, afterDiscount) : null;
  const shippingPrice = shipping?.ok ? shipping.price : 0;
  const pixDiscount = input.payment === "pix" ? afterDiscount - pixPriceOf(afterDiscount) : 0;
  return {
    subtotal,
    itemCount: itemCountOf(input.lines),
    coupon,
    discount,
    shipping,
    shippingPrice,
    pixDiscount,
    total: afterDiscount - pixDiscount + shippingPrice,
  };
}
