import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, MessageCircle } from "lucide-react";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — EFAJ Café" },
      { name: "description", content: "العنوان، الهاتف، البريد ومواعيد العمل لكافيه إفجاج." },
    ],
  }),
  component: () => (
    <Layout>
      <ContactPage />
    </Layout>
  ),
});

function ContactPage() {
  const info = [
    { Icon: MapPin, label: "العنوان", value: "٢٥ شارع التحرير، القاهرة، مصر" },
    { Icon: Phone, label: "تليفون", value: "01000 123 456" },
    { Icon: Mail, label: "إيميل", value: "hello@efaj.cafe" },
    { Icon: Clock, label: "ساعات العمل", value: "يوميًا من 8 صباحًا حتى 2 صباحًا" },
  ];

  return (
    <>
      <section className="py-16 text-center">
        <div className="max-w-3xl mx-auto px-5 space-y-4">
          <div className="text-gold text-sm font-bold tracking-widest animate-fade-up">⸺ تواصل معنا</div>
          <h1 className="text-5xl md:text-6xl font-extrabold animate-fade-up delay-100">
            <span className="text-gradient-gold">يلا</span> نتعرف
          </h1>
          <p className="text-muted-foreground text-lg animate-fade-up delay-200">
            عندك سؤال؟ اقتراح؟ أو عايز تحجز مكان؟ إحنا هنا عشانك
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-8 items-start">
          {/* Info + form */}
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {info.map(({ Icon, label, value }, i) => (
                <div key={label} className="glass rounded-2xl p-5 hover-lift animate-fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                  <div className="size-11 rounded-xl bg-gradient-gold grid place-items-center mb-3 shadow-gold">
                    <Icon className="size-5 text-primary-foreground" />
                  </div>
                  <div className="text-xs text-muted-foreground">{label}</div>
                  <div className="font-bold mt-1">{value}</div>
                </div>
              ))}
            </div>

            <form className="glass-strong rounded-3xl p-6 space-y-4 shadow-gold">
              <h2 className="text-2xl font-extrabold">ابعتلنا رسالة</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <input className="bg-input rounded-xl px-4 py-3 outline-none focus:ring-2 ring-gold border border-border" placeholder="الاسم" />
                <input className="bg-input rounded-xl px-4 py-3 outline-none focus:ring-2 ring-gold border border-border" placeholder="التليفون" />
              </div>
              <input className="w-full bg-input rounded-xl px-4 py-3 outline-none focus:ring-2 ring-gold border border-border" placeholder="الإيميل" />
              <textarea rows={5} className="w-full bg-input rounded-xl px-4 py-3 outline-none focus:ring-2 ring-gold border border-border resize-none" placeholder="رسالتك..." />
              <button type="button" className="btn-gold w-full rounded-xl py-3.5 font-extrabold">
                إرسال الرسالة
              </button>
            </form>

            <div className="glass rounded-2xl p-5 flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">تابعنا على</div>
                <div className="font-bold">@efaj.cafe</div>
              </div>
              <div className="flex gap-2">
                {[Instagram, Facebook, Twitter, MessageCircle].map((Icon, i) => (
                  <a key={i} href="#" className="size-11 grid place-items-center rounded-xl glass hover:bg-gradient-gold hover:text-primary-foreground transition-all hover:scale-110">
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="lg:sticky lg:top-28 space-y-4">
            <div className="glass-strong rounded-3xl overflow-hidden shadow-gold">
              <div className="aspect-[4/5] relative">
                <iframe
                  title="EFAJ Café Location"
                  src="https://www.google.com/maps?q=Cairo,Egypt&output=embed"
                  className="w-full h-full grayscale-[40%] contrast-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-gold/20 rounded-3xl" />
              </div>
            </div>
            <div className="glass rounded-2xl p-5 flex items-center gap-4">
              <div className="size-12 rounded-xl bg-gradient-gold grid place-items-center shadow-gold shrink-0">
                <MapPin className="size-6 text-primary-foreground" />
              </div>
              <div>
                <div className="font-bold">فرعنا الرئيسي</div>
                <div className="text-sm text-muted-foreground">٢٥ شارع التحرير، وسط البلد، القاهرة</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
