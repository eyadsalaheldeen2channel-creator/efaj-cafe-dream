import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CartProvider } from "@/lib/cart";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div dir="rtl" className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center glass-strong rounded-3xl p-10">
        <h1 className="text-7xl font-bold text-gradient-gold">٤٠٤</h1>
        <h2 className="mt-4 text-xl font-semibold">الصفحة مش موجودة</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          الصفحة اللي بتدور عليها مش موجودة أو تم نقلها.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-gold inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-bold">
            الرجوع للرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div dir="rtl" className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center glass-strong rounded-3xl p-10">
        <h1 className="text-xl font-semibold">حصل خطأ</h1>
        <p className="mt-2 text-sm text-muted-foreground">جرّب تحديث الصفحة.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn-gold rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            حاول مرة تانية
          </button>
          <a href="/" className="btn-outline-gold rounded-xl px-5 py-2.5 text-sm font-bold">
            الرئيسية
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "EFAJ Café — كافيه إيفاچ | تجربة قهوة فاخرة" },
      { name: "description", content: "إيفاچ كافيه — قهوة مختصة، حلويات فاخرة وأجواء سينمائية في قلب القاهرة." },
      { property: "og:title", content: "EFAJ Café — كافيه إيفاچ | تجربة قهوة فاخرة" },
      { property: "og:description", content: "إيفاچ كافيه — قهوة مختصة، حلويات فاخرة وأجواء سينمائية في قلب القاهرة." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "EFAJ Café — كافيه إيفاچ | تجربة قهوة فاخرة" },
      { name: "twitter:description", content: "إيفاچ كافيه — قهوة مختصة، حلويات فاخرة وأجواء سينمائية في قلب القاهرة." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/8EKy9Y792JOuONwRz1ICbIHu2Ii2/social-images/social-1779359447040-1000155478.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/8EKy9Y792JOuONwRz1ICbIHu2Ii2/social-images/social-1779359447040-1000155478.webp" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&family=Tajawal:wght@400;500;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <Outlet />
      </CartProvider>
    </QueryClientProvider>
  );
}
