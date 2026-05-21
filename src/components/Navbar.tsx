import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Coffee, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/menu", label: "المنيو" },
  { to: "/order", label: "اطلب دلوقتي" },
  { to: "/contact", label: "تواصل معنا" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-5 transition-all duration-500 ${
          scrolled ? "" : ""
        }`}
      >
        <nav
          className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${
            scrolled ? "glass-strong shadow-gold" : "glass"
          }`}
        >
          <Link to="/" className="flex items-center gap-2 group">
            <div className="size-10 rounded-xl bg-gradient-gold grid place-items-center shadow-gold group-hover:rotate-12 transition-transform duration-500">
              <Coffee className="size-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl font-extrabold text-gradient-gold tracking-wider">
                EFAJ
              </span>
              <span className="text-[10px] text-muted-foreground tracking-[0.3em]">
                CAFÉ
              </span>
            </div>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  activeOptions={{ exact: l.to === "/" }}
                  className="relative px-4 py-2 rounded-lg text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  activeProps={{ className: "text-gold" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/order"
            className="hidden md:inline-flex items-center gap-2 btn-gold px-5 py-2.5 rounded-xl text-sm font-bold relative"
          >
            <ShoppingBag className="size-4" />
            السلة
            {count > 0 && (
              <span className="absolute -top-2 -left-2 size-6 grid place-items-center rounded-full bg-ember text-white text-[11px] font-extrabold ring-2 ring-background">
                {count}
              </span>
            )}
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden size-10 grid place-items-center rounded-lg glass"
            aria-label="القائمة"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass-strong rounded-2xl p-4 animate-fade-up">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 rounded-lg hover:bg-secondary/50 text-sm font-medium"
                    activeProps={{ className: "text-gold bg-secondary/40" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
