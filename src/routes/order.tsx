import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag, Truck, Store, MessageCircle, Tag, Check } from "lucide-react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import { products } from "@/data/menu";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "اطلب دلوقتي — EFAJ Café" },
      { name: "description", content: "اطلب قهوتك المفضلة من إيفاچ: توصيل، استلام من الفرع، أو واتساب." },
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
  const { items, subtotal, add, sub, remove, clear } = useCart();
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState<{ code: string; percent: number } | null>(null);
  const [promoUsed, setPromoUsed] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && localStorage.getItem("efaj_promo_used") === "1") {
        setPromoUsed(true);
      }
    } catch {}
  }, []);

  const delivery = mode === "delivery" ? 1 : 0;
  const discount = useMemo(() => (promo ? Math.round(subtotal * promo.percent) / 1 : 0), [promo, subtotal]);
  const total = useMemo(() => Math.max(0, subtotal - discount) + delivery, [subtotal, discount, delivery]);

  const applyPromo = () => {
    if (promoUsed) {
      toast.error("الكود ده اتستخدم قبل كده — مسموح بمرة واحدة بس");
      return;
    }
    const code = promoInput.trim().toUpperCase();
    const codes: Record<string, number> = { EFAJ25: 0.25, EFAJ10: 0.10 };
    if (codes[code]) {
      setPromo({ code, percent: codes[code] });
      setPromoUsed(true);
      try { localStorage.setItem("efaj_promo_used", "1"); } catch {}
      toast.success(`تم تفعيل خصم ${codes[code] * 100}%`);
    } else {
      toast.error("كود الخصم غير صحيح");
    }
  };

  const onAdd = (id: string, name: string) => {
    add(id);
    toast.success(`تم إضافة ${name}`, { duration: 1500 });
  };

  const onCheckout = () => {
    if (items.length === 0) return;
    toast.success("تم تأكيد طلبك! هنتواصل معاك خلال دقائق");
    clear();
  };

  const waMessage = encodeURIComponent(
    `طلب جديد من EFAJ:\n${items.map((i) => `• ${i.p.name} × ${i.qty} = ${i.p.price * i.qty} ج.م`).join("\n")}\n\nالإجمالي: ${total} ج.م\nطريقة الاستلام: ${mode === "delivery" ? "توصيل" : "استلام من الفرع"}${notes.trim() ? `\nملاحظات: ${notes.trim()}` : ""}`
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
                        onClick={() => onAdd(p.id, p.name)}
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
              {items.map(({ p, qty, teas }) => (
                <div key={p.id} className="flex items-start gap-3 glass rounded-xl p-3">
                  <img src={p.image} alt={p.name} loading="lazy" width={60} height={60}
                    className="size-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold truncate">{p.name}</div>
                    <div className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">{p.desc}</div>
                    <div className="text-xs text-gold mt-1">{p.price * qty} ج.م</div>
                    {teas && teas.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {teas.map((unit, i) => (
                          <span key={i} className="text-[10px] glass rounded-full px-2 py-0.5 text-muted-foreground">
                            {teas.length > 1 ? `بوكس ${i + 1}: ` : "الشاي: "}{unit.join(" / ")}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 glass rounded-lg p-1 self-center">
                    <button onClick={() => sub(p.id)} className="size-7 grid place-items-center hover:text-gold"><Minus className="size-3" /></button>
                    <span className="w-6 text-center text-sm font-bold">{qty}</span>
                    <button onClick={() => add(p.id)} className="size-7 grid place-items-center hover:text-gold"><Plus className="size-3" /></button>
                  </div>
                  <button onClick={() => remove(p.id)} className="text-muted-foreground hover:text-destructive self-center">
                    <Trash2 className="size-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Promo code */}
            <div className="space-y-2">
              {!promo ? (
                promoUsed ? (
                  <div className="text-xs text-muted-foreground glass rounded-xl px-3 py-2.5 text-center">
                    تم استخدام كود الخصم — مسموح بمرة واحدة بس لكل زبون
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="size-4 text-gold absolute right-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="كود الخصم"
                        className="w-full glass rounded-xl py-2.5 pr-10 pl-3 text-sm bg-transparent outline-none focus:ring-2 focus:ring-gold/50"
                      />
                    </div>
                    <button
                      onClick={applyPromo}
                      disabled={!promoInput.trim()}
                      className="btn-outline-gold rounded-xl px-4 text-sm font-bold disabled:opacity-50"
                    >
                      تفعيل
                    </button>
                  </div>
                )
              ) : (
                <div className="flex items-center justify-between glass rounded-xl px-3 py-2.5">
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="size-4 text-gold" />
                    <span className="font-bold">{promo.code}</span>
                    <span className="text-muted-foreground">— خصم {promo.percent * 100}%</span>
                  </div>
                  <button
                    onClick={() => { setPromo(null); setPromoInput(""); }}
                    className="text-muted-foreground hover:text-destructive text-xs"
                  >
                    إلغاء
                  </button>
                </div>
              )}
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <label htmlFor="order-notes" className="text-sm font-bold block">أي تفاصيل</label>
              <textarea
                id="order-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="اكتب أي ملاحظات أو تفاصيل خاصة بالطلب..."
                rows={3}
                maxLength={500}
                className="w-full glass rounded-xl p-3 text-sm bg-transparent outline-none focus:ring-2 focus:ring-gold/50 resize-none"
              />
            </div>

            {/* Totals */}
            <div className="border-t border-border/50 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>المجموع</span><span>{subtotal} ج.م</span>
              </div>
              {promo && (
                <div className="flex justify-between text-gold">
                  <span>الخصم</span><span>-{discount} ج.م</span>
                </div>
              )}
              <div className="flex justify-between text-muted-foreground">
                <span>التوصيل</span><span>{delivery} ج.م</span>
              </div>
              <div className="flex justify-between text-lg font-extrabold pt-2 border-t border-border/50">
                <span>الإجمالي</span>
                <span className="text-gradient-gold">{total} ج.م</span>
              </div>
            </div>

            <button
              onClick={onCheckout}
              disabled={items.length === 0}
              className="w-full btn-gold rounded-xl py-3.5 font-extrabold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              تأكيد الطلب
            </button>

            <a
              href={`https://wa.me/201013291073?text=${waMessage}`}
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
