import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products, type Product } from "@/data/menu";

type CartCtx = {
  cart: Record<string, number>;
  boxTeas: Record<string, string[][]>; // per product id: array of unit selections
  items: { p: Product; qty: number; teas?: string[][] }[];
  count: number;
  subtotal: number;
  add: (id: string) => void;
  addWithTeas: (id: string, teas: string[]) => void;
  sub: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "efaj_cart_v1";
const KEY_TEAS = "efaj_cart_teas_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [boxTeas, setBoxTeas] = useState<Record<string, string[][]>>({});

  useEffect(() => {
    try {
      if (typeof window === "undefined") return;
      const raw = localStorage.getItem(KEY);
      if (raw) setCart(JSON.parse(raw));
      const rawT = localStorage.getItem(KEY_TEAS);
      if (rawT) setBoxTeas(JSON.parse(rawT));
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {}
  }, [cart]);
  useEffect(() => {
    try { localStorage.setItem(KEY_TEAS, JSON.stringify(boxTeas)); } catch {}
  }, [boxTeas]);

  const value = useMemo<CartCtx>(() => {
    const items = Object.entries(cart)
      .map(([id, qty]) => ({ p: products.find((x) => x.id === id)!, qty, teas: boxTeas[id] }))
      .filter((x) => x.p && x.qty > 0);
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + i.p.price * i.qty, 0);
    return {
      cart, boxTeas, items, count, subtotal,
      add: (id) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 })),
      addWithTeas: (id, teas) => {
        setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
        setBoxTeas((b) => ({ ...b, [id]: [...(b[id] ?? []), teas] }));
      },
      sub: (id) => {
        setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) - 1) }));
        setBoxTeas((b) => {
          if (!b[id]) return b;
          const next = [...b[id]];
          next.pop();
          return { ...b, [id]: next };
        });
      },
      remove: (id) => {
        setCart((c) => { const n = { ...c }; delete n[id]; return n; });
        setBoxTeas((b) => { const n = { ...b }; delete n[id]; return n; });
      },
      clear: () => { setCart({}); setBoxTeas({}); },
    };
  }, [cart, boxTeas]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
}
