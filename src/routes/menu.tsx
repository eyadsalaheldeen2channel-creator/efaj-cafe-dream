import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, ShoppingBag, X } from "lucide-react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import { categories, products, TEA_OPTIONS, type Product } from "@/data/menu";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "المنيو — EFAJ Café" },
      { name: "description", content: "تصفح منيو إيفاچ: قهوة ساخنة، مثلجة، عصائر، ميلك شيك، حلويات وفطار." },
    ],
  }),
  component: () => (
    <Layout>
      <MenuPage />
    </Layout>
  ),
});

function MenuPage() {
  const [active, setActive] = useState<string>("offers");
  const filtered = products.filter((p) => p.category === active);
  const { add, addWithTeas, count, subtotal } = useCart();
  const [picker, setPicker] = useState<Product | null>(null);
  const [picks, setPicks] = useState<string[]>([]);

  const openPicker = (p: Product) => {
    setPicks(Array.from({ length: p.teaCount ?? 0 }, () => TEA_OPTIONS[0]));
    setPicker(p);
  };

  const confirmPicker = () => {
    if (!picker) return;
    addWithTeas(picker.id, picks);
    toast.success(`تم إضافة ${picker.name} للسلة`, { duration: 1800 });
    setPicker(null);
  };

  const onAdd = (p: Product) => {
    if (p.teaCount && p.teaCount > 0) {
      openPicker(p);
      return;
    }
    add(p.id);
    toast.success(`تم إضافة ${p.name} للسلة`, { duration: 1800 });
  };


  return (
    <>
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-5 text-center space-y-5">
          <div className="text-gold text-sm font-bold tracking-widest animate-fade-up">⸺ المنيو</div>
          <h1 className="text-5xl md:text-7xl font-extrabold animate-fade-up delay-100">
            <span className="text-gradient-gold">طعم</span> فوق الوصف
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg animate-fade-up delay-200">
            اختار صنفك المفضل من تشكيلة إيفاچ المختارة بعناية. كل صنف محضّر باحترافية ومكوّنات فاخرة.
          </p>
        </div>
      </section>

      {/* CATEGORY TABS */}
      <section className="sticky top-20 z-30 py-4">
        <div className="max-w-7xl mx-auto px-5">
          <div className="glass-strong rounded-2xl p-2 flex gap-2 overflow-x-auto">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`shrink-0 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  active === c.id
                    ? "btn-gold shadow-gold"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FLOATING CART */}
      {count > 0 && (
        <div className="fixed bottom-6 inset-x-0 z-40 px-5 pointer-events-none">
          <Link
            to="/order"
            className="pointer-events-auto mx-auto max-w-md flex items-center justify-between glass-strong shadow-gold rounded-2xl px-5 py-3 animate-fade-up hover:scale-[1.02] transition-transform"
          >
            <div className="flex items-center gap-3">
              <div className="relative size-11 grid place-items-center rounded-xl bg-gradient-gold shadow-gold">
                <ShoppingBag className="size-5 text-primary-foreground" />
                <span className="absolute -top-1 -left-1 size-5 grid place-items-center rounded-full bg-ember text-white text-[10px] font-bold">
                  {count}
                </span>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">السلة</div>
                <div className="font-extrabold">{subtotal} ج.م</div>
              </div>
            </div>
            <span className="btn-gold rounded-xl px-4 py-2 text-sm font-bold">إتمام الطلب</span>
          </Link>
        </div>
      )}

      {/* PRODUCTS GRID */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5">
          <div key={active} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <article
                key={p.id}
                className="group glass rounded-3xl overflow-hidden hover-lift animate-fade-up"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    width={800} height={600}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 glass-strong rounded-full px-3 py-1 text-xs font-bold text-gold">
                    {categories.find((c) => c.id === p.category)?.name}
                  </div>
                  {p.oldPrice && (
                    <div className="absolute top-4 left-4 bg-ember text-white rounded-full px-3 py-1 text-xs font-extrabold shadow-lg">
                      وفّر {p.oldPrice - p.price} ج.م
                    </div>
                  )}
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-extrabold leading-tight">{p.name}</h3>
                    <div className="text-gold font-extrabold text-xl whitespace-nowrap flex items-center gap-2">
                      {p.oldPrice && (
                        <span className="text-muted-foreground text-sm line-through font-normal">{p.oldPrice}</span>
                      )}
                      {p.price} <span className="text-xs text-muted-foreground font-normal">ج.م</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-xl">{p.desc}</p>
                  <button
                    onClick={() => onAdd(p)}
                    className="w-full btn-outline-gold rounded-xl py-2.5 text-sm font-bold inline-flex items-center justify-center gap-2 group-hover:btn-gold transition-all"
                  >
                    <Plus className="size-4" />
                    أضف للسلة
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tea picker dialog */}
      {picker && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm grid place-items-center px-5 animate-fade-up"
          onClick={() => setPicker(null)}
        >
          <div
            className="glass-strong rounded-3xl p-6 w-full max-w-md shadow-gold space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-gold text-xs font-bold tracking-widest">⸺ اختار نوع الشاي</div>
                <h3 className="text-2xl font-extrabold mt-1">{picker.name}</h3>
              </div>
              <button
                onClick={() => setPicker(null)}
                className="size-9 grid place-items-center rounded-lg hover:bg-secondary/50 text-muted-foreground"
                aria-label="close"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-3 max-h-72 overflow-auto pr-1">
              {picks.map((sel, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="text-sm font-bold text-muted-foreground">شاي #{idx + 1}</div>
                  <div className="grid grid-cols-3 gap-2">
                    {TEA_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        onClick={() =>
                          setPicks((arr) => arr.map((v, i) => (i === idx ? opt : v)))
                        }
                        className={`py-2.5 rounded-xl text-sm font-bold transition-all ${
                          sel === opt ? "btn-gold shadow-gold" : "glass text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={confirmPicker}
              className="w-full btn-gold rounded-xl py-3.5 font-extrabold"
            >
              أضف للسلة
            </button>
          </div>
        </div>
      )}
    </>
  );
}
