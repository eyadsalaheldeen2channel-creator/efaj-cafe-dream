import itemTea from "@/assets/item-tea.jpg";
import itemTeaMilk from "@/assets/item-tea-milk.jpg";
import itemTeaMint from "@/assets/item-tea-mint.jpg";
import itemCoffee from "@/assets/item-coffee.jpg";
import itemNescafe from "@/assets/item-nescafe.jpg";
import itemCake from "@/assets/item-cake.jpg";
import itemCookieMug from "@/assets/item-cookie-mug.jpg";
import itemToast from "@/assets/item-toast.jpg";
import itemOfferBox from "@/assets/item-offer-box.jpg";

export type Product = {
  id: string;
  name: string;
  desc: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
};

// 👇 الفئات (categories)
export const categories = [
  { id: "offers", name: "العروض" },
  { id: "drinks", name: "مشروبات" },
  { id: "snacks", name: "أكل خفيف" },
] as const;

// 👇 المنتجات
export const products: Product[] = [
  // ============ العروض ============
  { id: "offer-aldeeq",  name: "بوكس عالديق",   desc: "كيكة مج خفيفة + شاي (عادي أو بلبن أو بنعناع)", price: 10, oldPrice: 15, image: itemOfferBox, category: "offers" },
  { id: "offer-family",  name: "بوكس العيلة",   desc: "كيكة مج خفيفة + شاي (عادي أو بلبن أو بنعناع)", price: 10, oldPrice: 15, image: itemOfferBox, category: "offers" },

  // ============ مشروبات ============
  { id: "tea",        name: "شاي",            desc: "شاي أحمر مظبوط على مزاجك",            price: 5,  image: itemTea,       category: "drinks" },
  { id: "tea-milk",   name: "شاي بلبن",       desc: "شاي دافي مع لبن طازج",                price: 5,  image: itemTeaMilk,   category: "drinks" },
  { id: "tea-mint",   name: "شاي بالنعناع",   desc: "شاي منعش بأوراق النعناع الطازجة",     price: 5,  image: itemTeaMint,   category: "drinks" },
  { id: "coffee",     name: "قهوة",           desc: "قهوة عربي على الفحم",                  price: 10, image: itemCoffee,    category: "drinks" },
  { id: "nescafe",    name: "نسكافيه",        desc: "نسكافيه كلاسيك سخن",                   price: 10, image: itemNescafe,   category: "drinks" },

  // ============ أكل خفيف ============
  { id: "cake",       name: "كيكة",           desc: "شريحة كيكة طازة كل يوم",               price: 10, image: itemCake,      category: "snacks" },
  { id: "cookie-mug", name: "كوكيز مج",       desc: "كوكيز شوكولاتة في مج سخن",             price: 10, image: itemCookieMug, category: "snacks" },
  { id: "toast-1",    name: "واحد توست",      desc: "توست محمّص بالجبنة",                   price: 5,  image: itemToast,     category: "snacks" },
  { id: "toast-2",    name: "اتنين توست",     desc: "اتنين توست بالجبنة",                   price: 10, image: itemToast,     category: "snacks" },
];
