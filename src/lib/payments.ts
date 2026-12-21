import type { PaymentMethod } from "@/lib/cart-math";

/**
 * Ponto único de integração com o gateway de pagamento (Pix, cartão, boleto).
 *
 * Hoje NÃO cobra nada: apenas devolve um número de pedido de demonstração.
 * Ao integrar um gateway, troque o corpo desta função por uma chamada a uma
 * função de servidor que cria o pedido e a cobrança, recalculando os totais no
 * servidor com as regras de `cart-math.ts`.
 */
export type OrderDraft = {
  customer: { name: string; email: string; cpf: string; phone: string };
  address: {
    cep: string;
    street: string;
    number: string;
    complement: string;
    district: string;
    city: string;
    state: string;
  };
  payment: PaymentMethod;
  items: { productId: string; variant: string | null; qty: number; unitPrice: number }[];
  couponCode: string | null;
  total: number;
};

export type OrderResult = { orderNumber: string; status: "aguardando_integracao" };

export async function submitOrder(_draft: OrderDraft): Promise<OrderResult> {
  await new Promise((resolve) => setTimeout(resolve, 900));
  const orderNumber = `SK-${Math.floor(100000 + Math.random() * 900000)}`;
  return { orderNumber, status: "aguardando_integracao" };
}
