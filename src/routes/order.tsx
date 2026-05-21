import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag, Truck, Store, MessageCircle } from "lucide-react";
import { Layout } from "@/components/Layout";
import { products } from "@/data/menu";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "اطلب دلوقتي — EFAJ Café" },
      { name: "description", content: "اطلب قهوتك المفضلة من إفجاج: توصيل، استلام من الفرع، أو واتساب." },
    ],
  }),
  component: () => (
    <Layout>
      <OrderPage />
    </Layout>
  ),
});

const featured = products.slice(0, 8);

function OrderPage() {
  const [cart, setCart] = useState<Record<string, number>>({ p1: 1, p13: 1 });
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");

  const items = Object.entries(cart)
    .map(([id, qty]) => ({ p: products.find((x) => x.id === id)!, qty }))
    .filter((x) => x.p && x.qty > 0);

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.p.price * i.qty, 0), [items]);
  const delivery = mode === "delivery" ? 25 : 0;
  const total = subtotal + delivery;

  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const sub = (id: string) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) - 1) }));
  const remove = (id: string) => setCart((c) => { const n = { ...c }; delete n[id]; return n; });

  const waMessage = encodeURIComponent(
    `طلب جديد من EFAJ:\n${items.map((i) => `• ${i.p.name} × ${i.qty} = ${i.p.price * i.qty} ج.م`).join("\n")}\n\nالإجمالي: ${total} ج.م\nطريقة الاستلام: ${mode === "delivery" ? "توصيل" : "استلام من الفرع"}`
  );

  return (
    <>
      <section className="py-16 text-center">
        <div className="max-w-3xl mx-auto px-5 space-y-4">
          <div className="text-gold text-sm font-bold tracking-widest animate-fade-up">⸺ اطلب أونلاين</div>
          <h1 className="text-5xl md:text-6xl font-extrabold animate-fade-up delay-100">
            <span className="text-gradient-gold">قهوتك</span> على الباب
          </h1>
          <p className="text-muted-foreground text-lg animate-fade-up delay-200">
            اختار صنفك، حدّد طريقة الاستلام، وكمّل الأوردر بكل سهولة
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-3 gap-8">
          {/* Products */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-extrabold flex items-center gap-2">
              <ShoppingBag className="text-gold" /> الأصناف الأكثر طلباً
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {featured.map((p) => (
                <div key={p.id} className="glass rounded-2xl p-4 flex gap-4 hover-lift">
                  <img src={p.image} alt={p.name} loading="lazy" width={120} height={120}
                    className="size-24 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold truncate">{p.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{p.desc}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-gold font-bold">{p.price} ج.م</span>
                      <button
                        onClick={() => add(p.id)}
                        className="btn-gold size-9 grid place-items-center rounded-lg"
                        aria-label="add"
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart */}
          <aside className="lg:sticky lg:top-28 h-fit glass-strong rounded-3xl p-6 space-y-5 shadow-gold">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold">السلة</h2>
              <span className="text-xs text-muted-foreground">{items.length} صنف</span>
            </div>

            {/* Mode */}
            <div className="grid grid-cols-2 gap-2 p-1 glass rounded-xl">
              <button
                onClick={() => setMode("delivery")}
                className={`py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  mode === "delivery" ? "btn-gold" : "text-muted-foreground"
                }`}
              >
                <Truck className="size-4" /> توصيل
              </button>
              <button
                onClick={() => setMode("pickup")}
                className={`py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  mode === "pickup" ? "btn-gold" : "text-muted-foreground"
                }`}
              >
                <Store className="size-4" /> استلام
              </button>
            </div>

            {/* Items */}
            <div className="space-y-3 max-h-72 overflow-auto pr-1">
              {items.length === 0 && (
                <div className="text-center py-10 text-muted-foreground text-sm">
                  السلة فاضية — ابدأ بإضافة منتجاتك المفضلة
                </div>
              )}
              {items.map(({ p, qty }) => (
                <div key={p.id} className="flex items-center gap-3 glass rounded-xl p-3">
                  <img src={p.image} alt={p.name} loading="lazy" width={60} height={60}
                    className="size-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold truncate">{p.name}</div>
                    <div className="text-xs text-gold">{p.price * qty} ج.م</div>
                  </div>
                  <div className="flex items-center gap-1 glass rounded-lg p-1">
                    <button onClick={() => sub(p.id)} className="size-7 grid place-items-center hover:text-gold"><Minus className="size-3" /></button>
                    <span className="w-6 text-center text-sm font-bold">{qty}</span>
                    <button onClick={() => add(p.id)} className="size-7 grid place-items-center hover:text-gold"><Plus className="size-3" /></button>
                  </div>
                  <button onClick={() => remove(p.id)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="size-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t border-border/50 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>المجموع</span><span>{subtotal} ج.م</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>التوصيل</span><span>{delivery} ج.م</span>
              </div>
              <div className="flex justify-between text-lg font-extrabold pt-2 border-t border-border/50">
                <span>الإجمالي</span>
                <span className="text-gradient-gold">{total} ج.م</span>
              </div>
            </div>

            <button
              disabled={items.length === 0}
              className="w-full btn-gold rounded-xl py-3.5 font-extrabold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              تأكيد الطلب
            </button>

            <a
              href={`https://wa.me/201000123456?text=${waMessage}`}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 font-bold bg-[#25D366] text-white hover:opacity-90 transition"
            >
              <MessageCircle className="size-5" />
              اطلب عبر واتساب
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
