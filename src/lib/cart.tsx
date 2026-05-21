import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products, type Product } from "@/data/menu";

type CartCtx = {
  cart: Record<string, number>;
  items: { p: Product; qty: number }[];
  count: number;
  subtotal: number;
  add: (id: string) => void;
  sub: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "efaj_cart_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(KEY) : null;
      if (raw) setCart(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {}
  }, [cart]);

  const value = useMemo<CartCtx>(() => {
    const items = Object.entries(cart)
      .map(([id, qty]) => ({ p: products.find((x) => x.id === id)!, qty }))
      .filter((x) => x.p && x.qty > 0);
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + i.p.price * i.qty, 0);
    return {
      cart, items, count, subtotal,
      add: (id) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 })),
      sub: (id) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) - 1) })),
      remove: (id) => setCart((c) => { const n = { ...c }; delete n[id]; return n; }),
      clear: () => setCart({}),
    };
  }, [cart]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
}
