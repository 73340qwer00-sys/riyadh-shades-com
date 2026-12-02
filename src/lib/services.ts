import carShade from "@/assets/car-shade.jpg";
import tent from "@/assets/bedouin-tent.jpg";
import pergola from "@/assets/pergola.jpg";
import screens from "@/assets/screens.jpg";
import hangar from "@/assets/hangar.jpg";
import pool from "@/assets/pool-shade.jpg";
import spRoom from "@/assets/sandwich-panel-6664185b901de42ab437daa0474bf28a.jpg.asset.json";
import spInstall from "@/assets/sandwich-panel-9b5488e4be1ad8833e32e5e49482ffbf.jpg.asset.json";
import spKiosk from "@/assets/sandwich-panel-6ec565b2e46e677c42e4bee58b51fa87.jpg.asset.json";
import spCorridor from "@/assets/sandwich-panel-8806be866b992ca7c558a3a2e2d2e447.jpg.asset.json";
import scrWrought from "@/assets/screen-eff12790659244b812ad0024d8da2f89.jpg.asset.json";
import scrCream from "@/assets/screen-0269178e00149a52f274cd5b73574882.jpg.asset.json";
import scrRoof from "@/assets/screen-4f9500e6c38c3cb909227eaf2f4cbc87.jpg.asset.json";
import scrYard from "@/assets/screen-5a5287dd269cd6c61e5bbb3bc2aa634e_1.jpg.asset.json";
import csBeige from "@/assets/carshade-8151f5c9f527772a2cddec6437cc4dd2_2.jpg.asset.json";
import csBlue from "@/assets/carshade-eea8aebb2f8e45926c0cb9ec6d9a2606.jpg.asset.json";
import csCourt from "@/assets/carshade-89ce4eb9f5d14982ce4810a122611539.jpg.asset.json";
import csSeat from "@/assets/carshade-0138c9815fbd74adaef61f41f2721e0a.jpg.asset.json";
import csCant from "@/assets/carshade-e22517b98296b1cbeab9674d7315e5b9_4.jpg.asset.json";
import csGarage from "@/assets/carshade-c35a94dcc957fbdba6b8d03edcf6d1b6.jpg.asset.json";
import hgClosed from "@/assets/hangar-12a36d3575fa0985aa246979208037e4.jpg.asset.json";
import hgFrame from "@/assets/hangar-92620b2db1efeefe749389848e337b42.jpg.asset.json";
import hgWide from "@/assets/hangar-fa41f8491326f3ada55fd5a4868c15c1.jpg.asset.json";
import pgLouver from "@/assets/pergola-b8d9283e263f6aff6f58deb77659afd3.jpg.asset.json";
import pgWoodWall from "@/assets/pergola-40f5009c9ff3c7eb74f5881e634aeb76_1.jpg.asset.json";
import pgFirepit from "@/assets/pergola-9d9e2db398e14fcc6fd67133e0b28386.jpg.asset.json";
import pgCantilever from "@/assets/pergola-5816c8dc0906adf7fbfa244fce038343.jpg.asset.json";
import lexan1 from "@/assets/lexan-shade-1.jpg.asset.json";
import lexan2 from "@/assets/lexan-shade-2.jpg.asset.json";
import lexan3 from "@/assets/lexan-shade-3.jpg.asset.json";
import lexan4 from "@/assets/lexan-shade-4.jpg.asset.json";
import lexan5 from "@/assets/lexan-shade-5.jpg.asset.json";
import school1 from "@/assets/school-shade-1.jpg.asset.json";
import school2 from "@/assets/school-shade-2.jpg.asset.json";
import school3 from "@/assets/school-shade-3.jpg.asset.json";
import school4 from "@/assets/school-shade-4.jpg.asset.json";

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

export const serviceSectionPhotos = {
  shades: { img: csBeige.url, alt: "مظلات سيارات قماش" },
  screens: { img: scrCream.url, alt: "سواتر حديد مجدول" },
  other: { img: spRoom.url, alt: "غرفة سندويتش بنل" },
};

export const sandwichPanelService = {
  title: "سندويتش بنل في الرياض",
  introduction: "تنفيذ غرف وأسقف وتقفيل ممرات بالسندويتش بنل، حسب مقاسات الموقع وطبيعة الاستخدام، للمنازل والمنشآت في الرياض.",
  uses: [
    { title: "غرف وملاحق", img: spRoom.url, text: "إنشاء غرف وملاحق بألواح عازلة، مع تحديد الأبعاد والفتحات حسب احتياج الموقع." },
    { title: "تغطية الأسقف", img: spInstall.url, text: "تغطية أسقف المنشآت والملاحق بألواح مناسبة لطبيعة الاستخدام والهيكل الحامل." },
    { title: "تقفيل الممرات", img: spCorridor.url, text: "تغطية وتقفيل الممرات والمساحات الجانبية للاستفادة منها وحمايتها من الشمس." },
    { title: "أكشاك ومساحات خدمية", img: spKiosk.url, text: "تنفيذ أكشاك وغرف خدمة بمقاسات تتناسب مع المساحة المتاحة." },
  ],
  benefits: [
    { title: "عزل حراري", text: "تساعد الطبقة العازلة على تقليل انتقال الحرارة؛ مستوى العزل يعتمد على نوع الحشوة وسماكة الألواح." },
    { title: "وزن أخف", text: "أخف من كثير من حلول البناء التقليدية، مع ضرورة اختيار هيكل حامل مناسب للمشروع." },
    { title: "تركيب عملي", text: "الألواح الجاهزة تسهّل تجميع الغرف والأسقف وتقفيل المساحات مقارنة بأعمال البناء التقليدية." },
    { title: "مرونة في التنفيذ", text: "يمكن اختيار المقاسات والسماكات والتشطيبات المناسبة بحسب الاستخدام والمتطلبات الفنية." },
  ],
  areas: ["شمال الرياض", "جنوب الرياض", "شرق الرياض", "غرب الرياض", "وسط الرياض"],
  areaNote: "نخدم مشاريع السندويتش بنل داخل الرياض، ومنها الصناعية القديمة؛ تُحدَّد إمكانية التنفيذ وموعد المعاينة عند التواصل حسب موقع المشروع.",
  quoteMessage: "أرغب بطلب عرض سعر لتركيب سندويتش بنل في الرياض",
};

// معرض الأعمال مرتب حسب النوع — استبدل الصور هنا بصور الأعمال الحقيقية
export const galleryCategories = ["مظلات سيارات", "مظلات لكسان", "مظلات مدارس", "سواتر", "برجولات", "هناجر", "سندويتش بنل"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export const gallery: { category: GalleryCategory; title: string; img: string }[] = [
  { category: "مظلات مدارس", title: "مظلة للساحة الداخلية للمدرسة", img: school1.url },
  { category: "مظلات مدارس", title: "مظلة مقوسة للملعب المدرسي", img: school2.url },
  { category: "مظلات مدارس", title: "تغطية ساحة مدرسة بهيكل حديد", img: school3.url },
  { category: "مظلات مدارس", title: "مظلات هرمية لساحة المدرسة", img: school4.url },
  { category: "مظلات لكسان", title: "مظلة لكسان مقوسة للممر", img: lexan1.url },
  { category: "مظلات لكسان", title: "مظلة لكسان بهيكل حديد للممر", img: lexan2.url },
  { category: "مظلات لكسان", title: "مظلة لكسان للمساحة الجانبية", img: lexan3.url },
  { category: "مظلات لكسان", title: "مظلة لكسان مقوسة للحوش", img: lexan4.url },
  { category: "مظلات لكسان", title: "مظلة لكسان للحوش بإطار مزخرف", img: lexan5.url },
  { category: "مظلات سيارات", title: "مظلة سيارات قماش بيج", img: csBeige.url },
  { category: "مظلات سيارات", title: "مظلة سيارات مقوسة زرقاء", img: csBlue.url },
  { category: "مظلات سيارات", title: "مظلة سيارات كابولي", img: csCant.url },
  { category: "مظلات سيارات", title: "مظلة سيارات كراج", img: csGarage.url },
  { category: "مظلات سيارات", title: "مظلة قماش للحوش", img: csCourt.url },
  { category: "مظلات سيارات", title: "مظلة قماش للجلسة", img: csSeat.url },
  { category: "سواتر", title: "سواتر حديد مجدول", img: scrWrought.url },
  { category: "سواتر", title: "سواتر حديد مجدول سكري", img: scrCream.url },
  { category: "سواتر", title: "سواتر حديد على سور السطح", img: scrRoof.url },
  { category: "سواتر", title: "سواتر حديد أعلى السور", img: scrYard.url },
  { category: "برجولات", title: "برجولا حديد شرائح سوداء", img: pgLouver.url },
  { category: "برجولات", title: "برجولا حديد مع تكسية خشبية", img: pgWoodWall.url },
  { category: "برجولات", title: "برجولا حديد مع جلسة ومنقل", img: pgFirepit.url },
  { category: "برجولات", title: "برجولا حديد كابولي", img: pgCantilever.url },
  { category: "هناجر", title: "مستودع حديد مغلق", img: hgClosed.url },
  { category: "هناجر", title: "هيكل هنجر جملوني", img: hgFrame.url },
  { category: "هناجر", title: "هنجر مستودع واسع", img: hgWide.url },
  { category: "سندويتش بنل", title: "غرفة سندويتش بنل", img: spRoom.url },
  { category: "سندويتش بنل", title: "تركيب سندويتش بنل", img: spInstall.url },
  { category: "سندويتش بنل", title: "كشك سندويتش بنل", img: spKiosk.url },
  { category: "سندويتش بنل", title: "تقفيل ممر بالسندويتش بنل", img: spCorridor.url },
];
