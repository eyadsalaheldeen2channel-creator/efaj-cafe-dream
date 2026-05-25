import itemTea from "@/assets/item-tea.jpg";
import itemTeaMilk from "@/assets/item-tea-milk.jpg";
import itemTeaMint from "@/assets/item-tea-mint.jpg";
import itemCoffee from "@/assets/item-coffee.jpg";
import itemNescafe from "@/assets/item-nescafe.jpg";
import itemCake from "@/assets/item-mug-cake.jpg";
import itemCookieMug from "@/assets/item-cookie-mug.jpg";
import itemToast1 from "@/assets/item-toast-1.jpg";
import itemToast2 from "@/assets/item-toast-2.jpg";
import offerAldeeq from "@/assets/offer-aldeeq.jpg";
import offerFamily from "@/assets/offer-family.jpg";
import offerTwins from "@/assets/offer-twins.jpg";

export type Product = {
  id: string;
  name: string;
  desc: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  teaCount?: number;
};

export const TEA_OPTIONS = ["عادي", "بلبن", "بنعناع"] as const;
export type TeaOption = typeof TEA_OPTIONS[number];

// 👇 الفئات (categories)
export const categories = [
  { id: "offers", name: "العروض" },
  { id: "drinks", name: "مشروبات" },
  { id: "snacks", name: "أكل خفيف" },
] as const;

// 👇 المنتجات
export const products: Product[] = [
  // ============ العروض ============
  { id: "offer-aldeeq", name: "بوكس عالديق", desc: "كيكة مج خفيفة + شاي (عادي أو بلبن أو بنعناع)", price: 10, oldPrice: 15, image: offerAldeeq, category: "offers", teaCount: 1 },
  { id: "offer-family", name: "بوكس العيلة", desc: "4 شاي (عادي أو بلبن أو بنعناع) + اتنين توست + 2 كيكة مج", price: 45, oldPrice: 50, image: offerFamily, category: "offers", teaCount: 4 },
  { id: "offer-twins",  name: "بوكس Twins",  desc: "2 شاي (عادي أو بلبن أو بنعناع) + 2 كوكيز مج + 2 كيكة مج", price: 40, oldPrice: 48, image: offerTwins,  category: "offers", teaCount: 2 },

  // ============ مشروبات ============
  { id: "tea",        name: "شاي",            desc: "شاي أحمر مظبوط على مزاجك",            price: 5,  image: itemTea,       category: "drinks" },
  { id: "tea-milk",   name: "شاي بلبن",       desc: "شاي دافي مع لبن طازج",                price: 5,  image: itemTeaMilk,   category: "drinks" },
  { id: "tea-mint",   name: "شاي بالنعناع",   desc: "شاي منعش بأوراق النعناع الطازجة",     price: 5,  image: itemTeaMint,   category: "drinks" },
  { id: "coffee",     name: "قهوة",           desc: "قهوة عربي على الفحم",                  price: 10, image: itemCoffee,    category: "drinks" },
  { id: "nescafe",    name: "نسكافيه",        desc: "نسكافيه كلاسيك سخن",                   price: 10, image: itemNescafe,   category: "drinks" },

  // ============ أكل خفيف ============
  { id: "cake",       name: "كيكة المج",      desc: "كيكة مج طازة بالشوكولاتة",             price: 10, image: itemCake,      category: "snacks" },
  { id: "cookie-mug", name: "كوكيز مج",       desc: "كوكيز شوكولاتة في مج سخن",             price: 10, image: itemCookieMug, category: "snacks" },
  { id: "toast-1",    name: "واحد توست",      desc: "بيتزا ميكروويف — توستة مفتوحة بالجبنة المذابة والطماطم والخيار",                   price: 5,  image: itemToast1,     category: "snacks" },
  { id: "toast-2",    name: "اتنين توست",     desc: "بيتزا ميكروويف — ساندوتش توستتين بالجبنة المذابة والطماطم والخيار",                   price: 10, image: itemToast2,     category: "snacks" },
];
