import carShade from "@/assets/car-shade.jpg";
import tent from "@/assets/bedouin-tent.jpg";
import pergola from "@/assets/pergola.jpg";
import screens from "@/assets/screens.jpg";
import hangar from "@/assets/hangar.jpg";
import pool from "@/assets/pool-shade.jpg";

export const slides = [
  { pre: "انواع", hl: "مظلات السيارات", text: "عالم من المظلات التي نقدمها للسيارات والمنازل والحدائق", cta: "عرض المظلات", img: carShade },
  { pre: "انواع", hl: "بيوت الشعر", text: "بيوت شعر عربية ملكية وخيام للجلسات والراحة", cta: "عرض بيوت الشعر", img: tent },
  { pre: "انواع", hl: "برجولات الحدائق", text: "تصاميم برجولات خشبية وحديدية عصرية لجلساتك الخارجية", cta: "عرض البرجولات", img: pergola },
  { pre: "انواع", hl: "السواتر", text: "سواتر حديد وخشب وقماش لخصوصية كاملة لمنزلك", cta: "عرض السواتر", img: screens },
  { pre: "انواع", hl: "هناجر الحديد", text: "هناجر ومستودعات للمخازن التجارية والحكومية", cta: "عرض الهناجر", img: hangar },
];

export const mainWorks = [
  { title: "مظلات", img: carShade },
  { title: "سواتر", img: screens },
  { title: "برجولات", img: pergola },
  { title: "هناجر", img: hangar },
  { title: "بيوت شعر", img: tent },
  { title: "مظلات مسابح", img: pool },
];

export const shadeTypes = ["مظلات الشد الانشائي", "مظلات مساجد", "مظلات الاسواق", "مظلات لكسان", "مظلات بي في سي", "مظلات سيارات", "مظلات مسابح", "مظلات مدارس"];
export const screenTypes = ["سواتر خشبية", "سواتر قماش", "سواتر حديد", "سواتر مدارس", "سواتر بلاستيك"];
export const otherTypes = ["قرميد", "ساندوتش بنل", "شبوك", "تنسيق حدائق", "مخارج الطوارئ", "أعمال حدادة"];
