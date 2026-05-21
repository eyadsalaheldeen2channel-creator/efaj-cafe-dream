import hotCoffee from "@/assets/hot-coffee.jpg";
import icedCoffee from "@/assets/iced-coffee.jpg";
import freshJuice from "@/assets/fresh-juice.jpg";
import milkshake from "@/assets/milkshake.jpg";
import dessert from "@/assets/dessert.jpg";
import breakfast from "@/assets/breakfast.jpg";
import cappuccino from "@/assets/cappuccino.jpg";
import tiramisu from "@/assets/tiramisu.jpg";

export type Product = {
  id: string;
  name: string;
  desc: string;
  price: number;
  image: string;
  category: string;
};

export const categories = [
  { id: "hot", name: "قهوة ساخنة" },
  { id: "iced", name: "قهوة مثلجة" },
  { id: "juice", name: "عصائر فريش" },
  { id: "shake", name: "ميلك شيك" },
  { id: "dessert", name: "حلويات" },
  { id: "breakfast", name: "فطار" },
] as const;

export const products: Product[] = [
  { id: "p1", name: "لاتيه كلاسيك", desc: "إسبريسو إيطالي مع حليب مبخّر بلمسة قطيفة", price: 75, image: hotCoffee, category: "hot" },
  { id: "p2", name: "كابتشينو إفجاج", desc: "نكهة عميقة ورغوة كثيفة مع رسمة فنية", price: 80, image: cappuccino, category: "hot" },
  { id: "p3", name: "تركي سادة", desc: "قهوة تركي على الفحم بالطريقة الأصلية", price: 55, image: hotCoffee, category: "hot" },

  { id: "p4", name: "آيس كراميل ماكياتو", desc: "إسبريسو بارد مع كراميل وحليب مثلج", price: 95, image: icedCoffee, category: "iced" },
  { id: "p5", name: "كولد برو", desc: "قهوة منقوعة 18 ساعة بنكهة شوكولاتة", price: 90, image: icedCoffee, category: "iced" },
  { id: "p6", name: "آيس موكا", desc: "شوكولاتة بلجيكي مع إسبريسو وثلج", price: 100, image: icedCoffee, category: "iced" },

  { id: "p7", name: "برتقال فريش", desc: "برتقال طازج 100% بدون سكر مضاف", price: 60, image: freshJuice, category: "juice" },
  { id: "p8", name: "مانجو ألفونسو", desc: "مانجو طازج بنكهة المانجو الهندي", price: 70, image: freshJuice, category: "juice" },
  { id: "p9", name: "ليمون بالنعناع", desc: "ليمون منعش مع أوراق نعناع طازجة", price: 55, image: freshJuice, category: "juice" },

  { id: "p10", name: "شيك شوكولاتة", desc: "شوكولاتة بلجيكي مع آيس كريم فانيليا", price: 85, image: milkshake, category: "shake" },
  { id: "p11", name: "شيك فراولة", desc: "فراولة طازجة مع كريمة وحليب كامل الدسم", price: 80, image: milkshake, category: "shake" },
  { id: "p12", name: "أوريو شيك", desc: "بسكويت أوريو مع آيس كريم وكريمة مخفوقة", price: 90, image: milkshake, category: "shake" },

  { id: "p13", name: "لافا كيك", desc: "كيكة شوكولاتة سايحة مع آيس كريم فانيليا", price: 110, image: dessert, category: "dessert" },
  { id: "p14", name: "تيراميسو إيطالي", desc: "طبقات مسكربوني وقهوة على الطريقة الأصلية", price: 105, image: tiramisu, category: "dessert" },
  { id: "p15", name: "تشيز كيك توت", desc: "تشيز كيك كريمي مع صوص توت مشكّل", price: 95, image: dessert, category: "dessert" },

  { id: "p16", name: "فطار إفجاج", desc: "بيض، أفوكادو، كرواسون وقهوة من اختيارك", price: 145, image: breakfast, category: "breakfast" },
  { id: "p17", name: "بان كيك بالعسل", desc: "بان كيك ذهبي مع عسل وزبدة وفاكهة", price: 110, image: breakfast, category: "breakfast" },
  { id: "p18", name: "أومليت إسباني", desc: "بيض مع فلفل وطماطم وجبن شيدر", price: 120, image: breakfast, category: "breakfast" },
];
