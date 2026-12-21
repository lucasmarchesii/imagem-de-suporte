import { describe, expect, it } from "vitest";

import {
  computeTotals,
  evaluateCoupon,
  installmentsFor,
  shippingFor,
  subtotalOf,
} from "@/lib/cart-math";

describe("regras do carrinho", () => {
  it("soma o subtotal por preço e quantidade", () => {
    expect(subtotalOf([{ unitPrice: 3990, qty: 2 }, { unitPrice: 15990, qty: 1 }])).toBe(23970);
  });

  it("aplica 10% com o cupom SEKAI10 e recusa cupom desconhecido", () => {
    const lines = [{ unitPrice: 10000, qty: 1 }];
    expect(evaluateCoupon("sekai10", lines)).toMatchObject({ ok: true, discount: 1000 });
    expect(evaluateCoupon("NAOEXISTE", lines).ok).toBe(false);
  });

  it("só aceita o cupom de kit com 3 itens ou mais", () => {
    expect(evaluateCoupon("MEUKIT10", [{ unitPrice: 5000, qty: 2 }]).ok).toBe(false);
    expect(evaluateCoupon("MEUKIT10", [{ unitPrice: 5000, qty: 3 }])).toMatchObject({
      ok: true,
      discount: 1500,
    });
  });

  it("dá frete grátis a partir de R$ 199 e cobra abaixo disso", () => {
    expect(shippingFor("01310-100", 19900)).toMatchObject({ ok: true, price: 0, free: true });
    expect(shippingFor("01310-100", 19899)).toMatchObject({ ok: true, price: 1490, free: false });
    expect(shippingFor("123", 5000).ok).toBe(false);
  });

  it("parcela em até 6x sem juros com parcela mínima de R$ 20", () => {
    expect(installmentsFor(15990)).toEqual({ count: 6, value: 2665 });
    expect(installmentsFor(4990)).toEqual({ count: 2, value: 2495 });
    expect(installmentsFor(1500).count).toBe(1);
  });

  it("calcula o total com cupom, frete e 5% de desconto no Pix", () => {
    const totals = computeTotals({
      lines: [{ unitPrice: 10000, qty: 1 }],
      couponCode: "SEKAI10",
      cep: "01310100",
      payment: "pix",
    });
    expect(totals.discount).toBe(1000);
    expect(totals.pixDiscount).toBe(450);
    expect(totals.shippingPrice).toBe(1490);
    expect(totals.total).toBe(10040);
  });
});
