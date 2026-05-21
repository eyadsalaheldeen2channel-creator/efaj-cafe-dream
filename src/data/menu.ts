import itemTea from "@/assets/item-tea.jpg";
import itemTeaMilk from "@/assets/item-tea-milk.jpg";
import itemTeaMint from "@/assets/item-tea-mint.jpg";
import itemCoffee from "@/assets/item-coffee.jpg";
import itemNescafe from "@/assets/item-nescafe.jpg";
import itemCake from "@/assets/item-cake.jpg";
import itemCookieMug from "@/assets/item-cookie-mug.jpg";
import itemPizza from "@/assets/item-pizza.jpg";
import itemToast from "@/assets/item-toast.jpg";

export type Product = {
  id: string;
  name: string;
  desc: string;
  price: number;
  image: string;
  category: string;
};

// 👇 الفئات (categories)
export const categories = [
  { id: "drinks", name: "مشروبات" },
  { id: "snacks", name: "أكل خفيف" },
] as const;

// 👇 المنتجات
export const products: Product[] = [
  // ============ مشروبات ============
  { id: "tea",        name: "شاي",            desc: "شاي أحمر مظبوط على مزاجك",            price: 5,  image: itemTea,       category: "drinks" },
  { id: "tea-milk",   name: "شاي بلبن",       desc: "شاي دافي مع لبن طازج",                price: 5,  image: itemTeaMilk,   category: "drinks" },
  { id: "tea-mint",   name: "شاي بالنعناع",   desc: "شاي منعش بأوراق النعناع الطازجة",     price: 5,  image: itemTeaMint,   category: "drinks" },
  { id: "coffee",     name: "قهوة",           desc: "قهوة عربي على الفحم",                  price: 10, image: itemCoffee,    category: "drinks" },
  { id: "nescafe",    name: "نسكافيه",        desc: "نسكافيه كلاسيك سخن",                   price: 10, image: itemNescafe,   category: "drinks" },

  // ============ أكل خفيف ============
  { id: "cake",       name: "كيكة",           desc: "شريحة كيكة طازة كل يوم",               price: 10, image: itemCake,      category: "snacks" },
  { id: "cookie-mug", name: "كوكيز مج",       desc: "كوكيز شوكولاتة في مج سخن",             price: 10, image: itemCookieMug, category: "snacks" },
  { id: "pizza",      name: "بيتزا مايكروويف", desc: "بيتزا صغيرة سخنة على الطلب",          price: 10, image: itemPizza,     category: "snacks" },
  { id: "toast-1",    name: "توست (واحد)",    desc: "توست محمّص بالجبنة",                   price: 5,  image: itemToast,     category: "snacks" },
  { id: "toast-2",    name: "توست (اتنين)",   desc: "اتنين توست بالجبنة",                   price: 10, image: itemToast,     category: "snacks" },
];
