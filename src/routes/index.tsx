import { createFileRoute, Link } from "@tanstack/react-router";
import { Coffee, Clock, Award, ChevronLeft, Flame, Check, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { notifyOwner } from "@/lib/notify";
import { Layout } from "@/components/Layout";
import { products } from "@/data/menu";
import heroImg from "@/assets/hero-cafe.jpg";
import interiorImg from "@/assets/cafe-interior.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EFAJ Café — كافيه إيفاچ | الرئيسية" },
      { name: "description", content: "اكتشف تجربة قهوة فاخرة في إيفاچ كافيه — حبوب مختارة، حلويات يدوية وأجواء سينمائية." },
    ],
  }),
  component: () => (
    <Layout>
      <HomePage />
    </Layout>
  ),
});

function HomePage() {
  const featured = products.filter((p) => ["coffee", "tea-mint", "nescafe"].includes(p.id));
  const desserts = products.filter((p) => p.category === "snacks").slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] -mt-24 pt-24 flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="EFAJ Café interior"
            className="w-full h-full object-cover scale-105"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-background/40 via-background/70 to-background" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 w-full grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-7 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm">
              <span className="size-2 rounded-full bg-gold animate-glow" />
              مفتوح الآن — تعالى نشوفك
            </div>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05]">
              <span className="text-foreground">قهوة</span>{" "}
              <span className="text-gradient-gold">إيفاچ</span>
              <br />
              <span className="text-foreground/90 text-4xl md:text-5xl lg:text-6xl">
                تجربة فوق الوصف
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              حبوب مختارة بعناية من أحسن المزارع، حلويات مصنوعة بحب، وأجواء بتخلّيك تنسى الدنيا. أهلاً بيك في EFAJ.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/menu" className="btn-gold inline-flex items-center gap-2 px-7 py-4 rounded-xl font-bold text-base shadow-gold">
                شوف المنيو
                <ChevronLeft className="size-5" />
              </Link>
              <Link to="/order" className="btn-outline-gold inline-flex items-center gap-2 px-7 py-4 rounded-xl font-bold text-base">
                اطلب دلوقتي
              </Link>
            </div>

            <div className="flex gap-8 pt-6">
              {[
                { n: "+50", l: "نوع قهوة" },
                { n: "10K+", l: "عميل سعيد" },
                { n: "4.9★", l: "تقييم Google" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-3xl font-extrabold text-gradient-gold">{s.n}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:block relative animate-fade-up delay-300">
            <div className="relative aspect-square max-w-md ml-auto">
              <div className="absolute inset-0 rounded-full bg-gradient-gold blur-3xl opacity-30 animate-glow" />
              <div className="relative animate-float">
                <img
                  src={featured[0].image}
                  alt="signature drink"
                  className="rounded-3xl shadow-gold w-full"
                  width={500} height={500}
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass-strong rounded-2xl p-4 shadow-gold">
                <div className="flex items-center gap-3">
                  <Award className="size-8 text-gold" />
                  <div>
                    <div className="font-bold text-sm">أفضل قهوة 2025</div>
                    <div className="text-xs text-muted-foreground">جوائز التميز</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground text-xs tracking-widest animate-float">
          ↓ اكتشف أكتر
        </div>
      </section>

      {/* FEATURES STRIP */}
      <section className="py-12 border-y border-border/50 glass">
        <div className="max-w-7xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { Icon: Coffee, t: "حبوب مختصة", d: "من أحسن المزارع" },
            { Icon: Flame, t: "تحميص يومي", d: "طازج كل صباح" },
            { Icon: Clock, t: "توصيل سريع", d: "خلال 30 دقيقة" },
            { Icon: Award, t: "جودة فاخرة", d: "خبرة 10 سنين" },
          ].map(({ Icon, t, d }, i) => (
            <div key={t} className="flex items-center gap-4 animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="size-14 rounded-2xl bg-gradient-gold grid place-items-center shadow-gold shrink-0">
                <Icon className="size-6 text-primary-foreground" />
              </div>
              <div>
                <div className="font-bold">{t}</div>
                <div className="text-xs text-muted-foreground">{d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED DRINKS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <div className="text-gold text-sm font-bold tracking-widest mb-2">⸺ المشاريب المميزة</div>
              <h2 className="text-4xl md:text-5xl font-extrabold">
                <span className="text-gradient-gold">توقيع</span> إيفاچ
              </h2>
            </div>
            <Link to="/menu" className="btn-outline-gold rounded-xl px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2">
              كل المنيو <ChevronLeft className="size-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featured.map((p, i) => (
              <article
                key={p.id}
                className="group relative rounded-3xl overflow-hidden glass hover-lift animate-fade-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    width={800} height={1000}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-extrabold">{p.name}</h3>
                    <span className="text-gold font-bold text-lg">{p.price} ج.م</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DESSERTS */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <div className="text-gold text-sm font-bold tracking-widest mb-2">⸺ أحلى حلويات</div>
            <h2 className="text-4xl md:text-5xl font-extrabold">
              حلويات <span className="text-gradient-gold">يدوية فاخرة</span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">كل قطعة محضّرة بحب من شيف الحلويات بتاعنا</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {desserts.map((p, i) => (
              <article
                key={p.id}
                className="group glass rounded-3xl overflow-hidden hover-lift animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" width={800} height={600}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">{p.name}</h3>
                    <span className="text-gold font-bold">{p.price} ج.م</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img src={interiorImg} alt="cafe" loading="lazy" width={1600} height={1000}
              className="rounded-3xl shadow-gold" />
            <div className="absolute -bottom-8 -left-8 glass-strong rounded-2xl p-6 max-w-xs">
              <div className="text-5xl font-extrabold text-gradient-gold">10+</div>
              <div className="text-sm text-muted-foreground mt-1">سنين من الخبرة في عالم القهوة المختصة</div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="text-gold text-sm font-bold tracking-widest">⸺ عن إيفاچ</div>
            <p className="text-muted-foreground leading-loose text-lg">
              في إيفاچ، إحنا بنؤمن إن فنجان القهوة هو لحظة. لحظة بتجمعك بنفسك أو بحبايبك. كل تفصيلة عندنا — من اختيار الحبوب، للتحميص، للتقديم — مصممة عشان نديك لحظة لا تتنسى.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { t: "حبوب مختصة 100%", d: "من إثيوبيا، كولومبيا والبرازيل" },
                { t: "تحميص يومي", d: "ضمان للطزاجة والنكهة" },
                { t: "باريستا محترف", d: "فريق مدرّب على أعلى مستوى" },
                { t: "أجواء فاخرة", d: "مكان مصمم لراحتك" },
              ].map((f) => (
                <div key={f.t} className="glass rounded-2xl p-4">
                  <div className="font-bold text-sm">{f.t}</div>
                  <div className="text-xs text-muted-foreground mt-1">{f.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* SPECIAL OFFER */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="relative overflow-hidden rounded-[2rem] glass-strong p-10 md:p-16 text-center">
            <div className="absolute inset-0 bg-gradient-gold opacity-10" />
            <div className="absolute -top-20 -right-20 size-60 rounded-full bg-gold/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 size-60 rounded-full bg-ember/20 blur-3xl" />
            <div className="relative space-y-5">
              <div className="inline-flex px-4 py-1.5 rounded-full bg-gradient-gold text-primary-foreground text-xs font-extrabold">
                عرض خاص
              </div>
              <h2 className="text-4xl md:text-6xl font-extrabold">
                خصم <span className="text-gradient-gold">25%</span> على أول طلب
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-lg">
                استخدم كود <span className="text-gold font-bold">EFAJ25</span> واستمتع بخصم على أول أوردر أونلاين
              </p>
              <Link to="/order" className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold mt-4">
                اطلب دلوقتي
                <ChevronLeft className="size-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PricingSection />
    </>
  );
}

type Plan = {
  id: string;
  name: string;
  price: number;
  desc: string;
  features: { label: string; included: boolean }[];
  highlighted?: boolean;
};

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "مبتدئ",
    price: 10,
    desc: "مثالية للزوار الجدد. خصائص أساسية لتجربة القهوة والمشروبات.",
    features: [
      { label: "المبيعات والتسويق للمقهى", included: true },
      { label: "إدارة الحساب", included: true },
      { label: "بلا تخصيص", included: false },
      { label: "بلا دعم", included: false },
    ],
  },
  {
    id: "pro",
    name: "احترافي",
    price: 20,
    desc: "أدوات شاملة للمقاهي المتنامية. حسّن خدماتك وإنتاجيتك.",
    highlighted: true,
    features: [
      { label: "نظام إدارة الطلبات الكامل", included: true },
      { label: "صلاحية الوصول لكل المشروبات", included: true },
      { label: "القهوة المختصة", included: true },
      { label: "الدعم عبر البريد الإلكتروني", included: true },
    ],
  },
  {
    id: "expert",
    name: "خبير",
    price: 30,
    desc: "حل متقدم للمقاهي. خصائص متطورة + دعم من الدرجة الأولى.",
    features: [
      { label: "دعم غير محدود لخدمة العملاء", included: true },
      { label: "كافة المشروبات والخصائص", included: true },
      { label: "القهوة غير المحدودة", included: true },
      { label: "دعم مجاني على مدار الساعة", included: true },
    ],
  },
];

function PricingSection() {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const onPay = async (plan: Plan) => {
    setLoadingId(plan.id);
    const ok = await notifyOwner(
      `طلب اشتراك جديد — باقة ${plan.name}`,
      `الباقة: ${plan.name}\nالسعر: $${plan.price.toFixed(2)} / اليوم\nالوصف: ${plan.desc}\nالوقت: ${new Date().toLocaleString("ar-EG")}`
    );
    setLoadingId(null);
    if (ok) toast.success(`تم استلام طلب باقة ${plan.name} — هنتواصل معاك`);
    else toast.error("حصلت مشكلة، جرّب تاني");
  };

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center space-y-3 mb-12">
          <div className="text-gold text-sm font-bold tracking-widest">⸺ الأسعار</div>
          <h2 className="text-4xl md:text-5xl font-extrabold">
            <span className="text-gradient-gold">الأسعار</span> التنافسية
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            اختار الباقة اللي تناسب ميزانيتك واحتياجاتك — تجربة فورية ولو ما عجبتكش هنرجعلك فلوسك.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative glass-strong rounded-3xl p-7 flex flex-col gap-5 hover-lift ${
                plan.highlighted ? "ring-2 ring-gold shadow-gold" : ""
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-gold text-primary-foreground text-[11px] font-extrabold">
                  الأكثر طلباً
                </div>
              )}
              <div>
                <h3 className="text-2xl font-extrabold">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-gradient-gold">${plan.price.toFixed(2)}</span>
                  <span className="text-sm text-muted-foreground">/ اليوم</span>
                </div>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{plan.desc}</p>
              </div>

              <ul className="space-y-2.5 text-sm flex-1">
                {plan.features.map((f) => (
                  <li key={f.label} className="flex items-start gap-2">
                    {f.included ? (
                      <Check className="size-4 text-gold shrink-0 mt-0.5" />
                    ) : (
                      <X className="size-4 text-muted-foreground shrink-0 mt-0.5" />
                    )}
                    <span className={f.included ? "" : "text-muted-foreground line-through"}>{f.label}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onPay(plan)}
                disabled={loadingId === plan.id}
                className={`w-full rounded-xl py-3.5 font-extrabold transition disabled:opacity-50 ${
                  plan.highlighted ? "btn-gold" : "btn-outline-gold"
                }`}
              >
                {loadingId === plan.id ? "جاري الإرسال..." : "ادفع الآن"}
              </button>

              <p className="text-[11px] text-muted-foreground text-center">
                تجربة فورية — لو ما عجبتكش قهوتك، هنرجعلك فلوسك.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

