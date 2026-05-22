import { Link } from "@tanstack/react-router";
import { Coffee, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border/50">
      <div className="absolute inset-0 bg-gradient-dark pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-xl bg-gradient-gold grid place-items-center shadow-gold">
              <Coffee className="size-6 text-primary-foreground" />
            </div>
            <div>
              <div className="text-3xl font-extrabold text-gradient-gold">EFAJ</div>
              <div className="text-xs text-muted-foreground tracking-[0.3em]">PREMIUM CAFÉ</div>
            </div>
          </div>
          <p className="mt-5 text-muted-foreground max-w-md leading-relaxed">
            إفجاج كافيه — تجربة قهوة فاخرة في قلب القاهرة. حبوب مختارة بعناية، حلويات مصنوعة يدوياً، وأجواء سينمائية تستحق الزيارة.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="size-11 grid place-items-center rounded-xl glass hover:bg-gradient-gold hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                aria-label="social"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-gold font-bold mb-4">روابط سريعة</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/" className="hover:text-gold transition-colors">الرئيسية</Link></li>
            <li><Link to="/menu" className="hover:text-gold transition-colors">المنيو</Link></li>
            <li><Link to="/order" className="hover:text-gold transition-colors">اطلب دلوقتي</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">تواصل معنا</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-bold mb-4">تواصل</h4>
          <ul className="space-y-3 text-muted-foreground text-sm">
            <li className="flex items-center gap-2"><Phone className="size-4 text-gold" /> 01013291073</li>
            <li className="flex items-center gap-2"><Clock className="size-4 text-gold" /> يوميًا 10ص – 12م</li>
            <li className="flex items-center gap-2"><Mail className="size-4 text-gold" /> hello@efaj.cafe</li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-border/50 py-6 text-center text-sm text-muted-foreground">
        © 2026 EFAJ Café — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
