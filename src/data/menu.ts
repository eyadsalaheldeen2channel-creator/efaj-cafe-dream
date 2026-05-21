import hotCoffee from "@/assets/hot-coffee.jpg";
import cappuccino from "@/assets/cappuccino.jpg";
import dessert from "@/assets/dessert.jpg";
import tiramisu from "@/assets/tiramisu.jpg";
import breakfast from "@/assets/breakfast.jpg";
import freshJuice from "@/assets/fresh-juice.jpg";

export type Product = {
  id: string;
  name: string;
  desc: string;
  price: number;
  image: string;
  category: string;
};

// 👇 الفئات (categories) — تقدر تضيف فئة جديدة هنا
export const categories = [
  { id: "drinks", name: "مشروبات" },
  { id: "snacks", name: "أكل خفيف" },
] as const;

// 👇 المنتجات — عشان تضيف صنف جديد، اعمل copy لأي object تحت
//    وغيّر الـ id, name, desc, price, image, category
export const products: Product[] = [
  // ============ مشروبات ============
  { id: "tea",        name: "شاي",            desc: "شاي أحمر مظبوط على مزاجك",            price: 5,  image: hotCoffee,   category: "drinks" },
  { id: "tea-milk",   name: "شاي بلبن",       desc: "شاي دافي مع لبن طازج",                price: 5,  image: cappuccino,  category: "drinks" },
  { id: "tea-mint",   name: "شاي بالنعناع",   desc: "شاي منعش بأوراق النعناع الطازجة",     price: 5,  image: freshJuice,  category: "drinks" },
  { id: "coffee",     name: "قهوة",           desc: "قهوة عربي على الفحم",                  price: 10, image: hotCoffee,   category: "drinks" },
  { id: "nescafe",    name: "نسكافيه",        desc: "نسكافيه كلاسيك سخن",                   price: 10, image: cappuccino,  category: "drinks" },

  // ============ أكل خفيف ============
  { id: "cake",       name: "كيكة",           desc: "شريحة كيكة طازة كل يوم",               price: 10, image: dessert,     category: "snacks" },
  { id: "cookie-mug", name: "كوكيز مج",       desc: "كوكيز شوكولاتة في مج سخن",             price: 10, image: tiramisu,    category: "snacks" },
  { id: "pizza",      name: "بيتزا مايكروويف", desc: "بيتزا صغيرة سخنة على الطلب",          price: 10, image: breakfast,   category: "snacks" },
  { id: "toast-1",    name: "توست (واحد)",    desc: "توست محمّص بالجبنة",                   price: 5,  image: breakfast,   category: "snacks" },
  { id: "toast-2",    name: "توست (اتنين)",   desc: "اتنين توست بالجبنة",                   price: 10, image: breakfast,   category: "snacks" },
];
