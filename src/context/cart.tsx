import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { productsById, type Product } from "@/data/catalog";
import { computeTotals, type PaymentMethod, type Totals } from "@/lib/cart-math";

export type CartItem = { productId: string; variant: string | null; qty: number };

export type CartLine = CartItem & { key: string; product: Product; unitPrice: number; lineTotal: number };

type CartState = { items: CartItem[]; couponCode: string | null; cep: string | null };

type CartContextValue = {
  ready: boolean;
  lines: CartLine[];
  couponCode: string | null;
  cep: string | null;
  totals: Totals;
  totalsFor: (payment: PaymentMethod) => Totals;
  addItem: (productId: string, variant: string | null, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  setCoupon: (code: string | null) => void;
  setCep: (cep: string | null) => void;
  clear: () => void;
};

const STORAGE_KEY = "sekai-paper-cart";
const MAX_QTY = 20;
const emptyState: CartState = { items: [], couponCode: null, cep: null };

const CartContext = createContext<CartContextValue | null>(null);

const keyOf = (item: { productId: string; variant: string | null }) =>
  `${item.productId}::${item.variant ?? ""}`;

function readStored(): CartState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as Partial<CartState>;
    const items = Array.isArray(parsed.items)
      ? parsed.items.filter(
          (item): item is CartItem =>
            typeof item?.productId === "string" &&
            productsById[item.productId] !== undefined &&
            typeof item.qty === "number" &&
            item.qty > 0,
        )
      : [];
    return {
      items,
      couponCode: typeof parsed.couponCode === "string" ? parsed.couponCode : null,
      cep: typeof parsed.cep === "string" ? parsed.cep : null,
    };
  } catch {
    return emptyState;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CartState>(emptyState);
  const [ready, setReady] = useState(false);

  // O carrinho salvo só é lido depois da hidratação, para o HTML do servidor bater com o do navegador.
  useEffect(() => {
    setState(readStored());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // armazenamento indisponível: o carrinho segue valendo só nesta visita
    }
  }, [state, ready]);

  const addItem = useCallback((productId: string, variant: string | null, qty = 1) => {
    setState((prev) => {
      const key = keyOf({ productId, variant });
      const existing = prev.items.find((item) => keyOf(item) === key);
      const items = existing
        ? prev.items.map((item) =>
            keyOf(item) === key ? { ...item, qty: Math.min(MAX_QTY, item.qty + qty) } : item,
          )
        : [...prev.items, { productId, variant, qty: Math.min(MAX_QTY, qty) }];
      return { ...prev, items };
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setState((prev) => ({
      ...prev,
      items:
        qty <= 0
          ? prev.items.filter((item) => keyOf(item) !== key)
          : prev.items.map((item) =>
              keyOf(item) === key ? { ...item, qty: Math.min(MAX_QTY, qty) } : item,
            ),
    }));
  }, []);

  const removeItem = useCallback((key: string) => {
    setState((prev) => ({ ...prev, items: prev.items.filter((item) => keyOf(item) !== key) }));
  }, []);

  const setCoupon = useCallback((code: string | null) => {
    setState((prev) => ({ ...prev, couponCode: code }));
  }, []);

  const setCep = useCallback((cep: string | null) => {
    setState((prev) => ({ ...prev, cep }));
  }, []);

  const clear = useCallback(() => setState(emptyState), []);

  const value = useMemo<CartContextValue>(() => {
    const lines: CartLine[] = state.items.flatMap((item) => {
      const product = productsById[item.productId];
      if (!product) return [];
      return [
        {
          ...item,
          key: keyOf(item),
          product,
          unitPrice: product.price,
          lineTotal: product.price * item.qty,
        },
      ];
    });
    const totalsFor = (payment?: PaymentMethod) =>
      computeTotals({
        lines,
        couponCode: state.couponCode,
        cep: state.cep,
        ...(payment ? { payment } : {}),
      });
    return {
      ready,
      lines,
      couponCode: state.couponCode,
      cep: state.cep,
      totals: totalsFor(),
      totalsFor,
      addItem,
      setQty,
      removeItem,
      setCoupon,
      setCep,
      clear,
    };
  }, [state, ready, addItem, setQty, removeItem, setCoupon, setCep, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart precisa estar dentro de CartProvider");
  return context;
}
