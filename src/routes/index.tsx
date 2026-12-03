import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Phone, MessageCircle, Ruler, Headphones, ShieldCheck, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { businessStructuredData, pageHead } from "@/lib/seo";
import { slides, gallery, galleryCategories, type GalleryCategory, shadeTypes, screenTypes, otherTypes, serviceSectionPhotos, featuredServices } from "@/lib/services";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "/",
      site.searchTitle,
      `توريد وتركيب سندويتش بنل للغرف والملاحق والمستودعات في ${site.city}. اتصل على ${site.phone} لطلب عرض سعر.`,
    ),
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(businessStructuredData()) },
    ],
  }),
  component: Index,
});

function SectionTitle({ a, b }: { a: string; b: string }) {
  return (
    <div className="mb-10 text-center">
      <h2 className="text-3xl font-black text-primary md:text-4xl">{a} <span className="text-primary">{b}</span></h2>
      <span className="mx-auto mt-4 block h-0.5 w-10 bg-gold" />
    </div>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [paused]);
  const slide = slides[i];
  return (
    <section aria-label="خدماتنا" className="hero-frame relative overflow-hidden" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      {slides.map((s, k) => <img key={s.hl} src={s.img} alt={s.hl} width={1600} height={900} fetchPriority={k === 0 ? "high" : "auto"} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`} />)}
      <div className="absolute inset-0 bg-overlay" />
      <div className="relative mx-auto flex h-full max-w-6xl items-center justify-end px-6 pb-16 md:px-10">
        <div className="w-full max-w-lg text-right">
          <p className="mb-3 flex items-center gap-2 text-sm font-bold text-gold"><span className="h-0.5 w-8 bg-gold" />توريد • تصميم • تركيب</p>
          <h1 className="text-3xl font-black leading-snug text-hero-foreground md:text-5xl">{site.name}</h1>
          <div key={i} className="animate-fade-up">
            <h2 className="mt-4 text-2xl font-bold text-gold md:text-3xl">{slide?.hl}</h2>
            <p className="mt-3 max-w-md text-base leading-8 text-hero-muted md:text-lg">{slide?.text}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-gold font-bold text-gold-foreground hover:bg-gold/90"><a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("أرغب بطلب عرض سعر لـ " + (slide?.hl ?? "خدماتكم"))}`}><MessageCircle />طلب عرض سعر</a></Button>
            <Button asChild size="lg" variant="outline" className="border-hero-foreground/60 bg-transparent text-hero-foreground hover:bg-hero-foreground hover:text-primary"><a href={`tel:${site.phone}`}><Phone />اتصل الآن</a></Button>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-5 mx-auto flex max-w-6xl items-center justify-between px-6 md:px-10">
        <div className="flex gap-2">{slides.map((s, k) => <Button key={s.hl} variant="ghost" size="icon" onClick={() => setI(k)} aria-label={`شريحة ${k + 1}`} aria-pressed={i === k} className="h-8 w-8 hover:bg-hero-foreground/10"><span className={`block h-1 transition-all ${i === k ? "w-7 bg-gold" : "w-3 bg-hero-foreground/60"}`} /></Button>)}</div>
        <div className="flex gap-2"><Button variant="ghost" size="icon" aria-label="الشريحة السابقة" className="border border-hero-foreground/40 text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground" onClick={() => setI((i + slides.length - 1) % slides.length)}><ChevronRight /></Button><Button variant="ghost" size="icon" aria-label="الشريحة التالية" className="border border-hero-foreground/40 text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground" onClick={() => setI((i + 1) % slides.length)}><ChevronLeft /></Button></div>
      </div>
    </section>
  );
}

function Introduction() {
  return <>
    <section className="bg-feature-backdrop px-4 py-3">
      <div className="mx-auto grid max-w-6xl gap-0 bg-primary text-primary-foreground md:grid-cols-3">
        {[{ icon: ShieldCheck, title: "جودة في التنفيذ", text: "حلول تناسب طبيعة الموقع والاستخدام" }, { icon: Headphones, title: "اهتمام بعملائنا", text: "تواصل مباشر من المعاينة إلى التركيب" }, { icon: Ruler, title: "معاينة ورفع مقاسات", text: "عرض سعر حسب مساحة ومتطلبات مشروعك" }].map(({ icon: Icon, title, text }) => <div key={title} className="flex items-center gap-4 px-6 py-5 md:justify-center"><Icon className="size-8 shrink-0 text-gold" /><div><h2 className="text-base font-bold">{title}</h2><p className="mt-1 text-xs leading-6 text-primary-foreground/85">{text}</p></div></div>)}
      </div>
    </section>
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:gap-14 md:py-20">
      <div><p className="mb-3 text-sm font-bold text-primary">مظلات وسواتر وسندويتش بنل في {site.city}</p><h2 className="text-3xl font-black leading-relaxed text-primary">{site.name}</h2><span className="mt-3 block h-0.5 w-14 bg-gold" /><p className="mt-5 text-base leading-8 text-muted-foreground">{site.tagline}. ننفّذ المظلات للمواقف والساحات، والسواتر للأسوار والأحواش، والبرجولات للجلسات الخارجية، والهناجر للمستودعات.</p><p className="mt-3 text-base leading-8 text-muted-foreground">توريد وتركيب سندويتش بنل للغرف والملاحق والأسقف، بمقاسات وتشطيبات تتناسب مع متطلبات مشروعك.</p><div className="mt-6 flex flex-wrap items-center gap-5"><Button asChild><Link to="/about">تعرّف علينا<ArrowLeft /></Link></Button><span className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="size-4 text-primary" />{site.city} — {site.address.streetAddress}</span></div></div>
      <div className="relative pb-4 pl-4"><div className="absolute bottom-0 left-0 h-3/4 w-3/4 border-b-4 border-l-4 border-gold" aria-hidden="true" /><img src={serviceSectionPhotos.other.img} alt={serviceSectionPhotos.other.alt} width={800} height={600} loading="lazy" className="relative aspect-[4/3] w-full object-cover" /></div>
    </section>
  </>;
}

function Services({ onSelectGallery }: { onSelectGallery: (category: GalleryCategory) => void }) {
  return <section id="services" className="scroll-mt-28 bg-secondary py-14 md:py-20"><div className="mx-auto max-w-6xl px-5"><SectionTitle a="خدماتنا" b="المميزة" /><p className="mx-auto -mt-5 mb-9 max-w-2xl text-center text-base leading-8 text-muted-foreground">المظلات والسواتر والبرجولات والهناجر والسندويتش بنل، حلول متنوعة للمنازل والمنشآت في الرياض.</p><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{featuredServices.map(service => <article key={service.category} className="group overflow-hidden rounded-md border border-border bg-card shadow-service"><button aria-label={`عرض أعمال ${service.category}`} className="block aspect-[4/3] w-full cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-ring" onClick={() => onSelectGallery(service.category)}><img src={service.img} alt={service.title} width={800} height={600} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></button><div className="p-5 text-center"><h3 className="text-xl font-black text-primary">{service.title}</h3><span className="mx-auto mt-3 block h-0.5 w-8 bg-gold" /><Button variant="link" className="mt-3 font-bold" onClick={() => onSelectGallery(service.category)}>عرض الأعمال<ArrowLeft /></Button>{service.category === "سندويتش بنل" && <Button asChild variant="link" className="font-bold"><Link to="/sandwich-panel-riyadh">تفاصيل الخدمة</Link></Button>}</div></article>)}</div></div></section>;
}

function TypeList({ title, hl, items, photo, onSelectGallery }: { title: string; hl: string; items: string[]; photo: { img: string; alt: string }; onSelectGallery?: (category: GalleryCategory) => void }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-card shadow-service">
      <img src={photo.img} alt={photo.alt} width={800} height={600} loading="lazy" className="aspect-[4/3] w-full object-cover" />
      <div className="p-6">
      <h3 className="mb-4 text-xl font-black">{title} <span className="text-primary">{hl}</span></h3>
      <ul className="grid grid-cols-2 gap-3">
        {items.map((t) => {
          const category = galleryCategories.find((category) => category === t);
          return (
          <li key={t}>
            {category && onSelectGallery && (category === "مظلات لكسان" || category === "مظلات مدارس") ? (
              <Button variant="link" onClick={() => onSelectGallery(category)} className="h-auto justify-start whitespace-normal p-0 text-sm font-normal text-muted-foreground hover:text-primary">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{t}
              </Button>
            ) : (
            <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("أرغب بالاستفسار عن " + t)}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />{t}
            </a>
            )}
          </li>
          );
        })}
      </ul>
      </div>
    </div>
  );
}

function Gallery({ cat, setCat }: { cat: GalleryCategory | "الكل"; setCat: (category: GalleryCategory | "الكل") => void }) {
  const items = cat === "الكل" ? gallery : gallery.filter((g) => g.category === cat);
  return (
    <section id="gallery" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-14 md:py-20">
      <SectionTitle a="معرض" b="أعمالنا" />
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {(["الكل", ...galleryCategories] as const).map((c) => (
          <Button key={c} variant="outline" aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-sm border px-4 py-2 text-sm font-bold transition ${cat === c ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "border-border text-muted-foreground hover:text-primary"}`}>
            {c}
          </Button>
        ))}
      </div>
      <div className="mb-8 text-center">
        <Button asChild variant="outline"><Link to="/sandwich-panel-riyadh">خدمة سندويتش بنل في الرياض</Link></Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((w, k) => (
          <article key={w.title + k} className="flex min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card shadow-service">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={w.img} alt={w.title} width={800} height={600} loading="lazy" className={`h-full w-full ${w.category === "مظلات لكسان" || w.category === "مظلات مدارس" ? "object-contain" : "object-cover"}`} />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <span className="text-xs text-primary">{w.category}</span>
              <h3 className="mt-2 text-xl font-black leading-relaxed">{w.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{w.description}</p>
              <dl className="mb-5 mt-4 space-y-3 border-t border-border pt-4 text-sm leading-6">
                <div><dt className="font-bold">الخامة</dt><dd className="text-muted-foreground">{w.material}</dd></div>
                <div><dt className="font-bold">الاستخدام</dt><dd className="text-muted-foreground">{w.usage}</dd></div>
              </dl>
              <Button asChild variant="outline" className="mt-auto w-full whitespace-normal">
                <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("أرغب بالاستفسار عن " + w.title + " — " + w.usage)}`} aria-label={`استفسار واتساب عن ${w.title}`}>استفسار واتساب</a>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Index() {
  const [cat, setCat] = useState<GalleryCategory | "الكل">("الكل");
  function showGallery(category: GalleryCategory) {
    setCat(category);
    document.getElementById("gallery")?.scrollIntoView({ behavior: "instant", block: "start" });
  }
  return (
    <main>
      <Hero />
      <Introduction />
      <Services onSelectGallery={showGallery} />
      <Gallery cat={cat} setCat={setCat} />
      <section className="bg-secondary py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle a="أعمال" b="متنوعة" />
          <div className="grid gap-6 md:grid-cols-3">
            <TypeList title="أعمال" hl="المظلات" items={shadeTypes} photo={serviceSectionPhotos.shades} onSelectGallery={showGallery} />
            <TypeList title="أعمال" hl="السواتر" items={screenTypes} photo={serviceSectionPhotos.screens} onSelectGallery={showGallery} />
            <TypeList title="أعمال" hl="أخرى" items={otherTypes} photo={serviceSectionPhotos.other} onSelectGallery={showGallery} />
          </div>
        </div>
      </section>
      <section className="bg-primary px-5 py-14 text-center text-primary-foreground">
        <p className="mb-3 text-sm font-bold text-gold">خلّنا نبدأ مشروعك</p><h2 className="text-3xl font-black md:text-4xl">اطلب عرض سعر</h2>
        <p className="mx-auto mt-4 max-w-xl leading-8 text-primary-foreground/85">تواصل معنا للمعاينة وأخذ المقاسات وتحديد التصميم المناسب لموقعك.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="bg-gold font-bold text-gold-foreground hover:bg-gold/90"><a href={`https://wa.me/${site.whatsapp}`}><MessageCircle />مراسلتنا واتساب</a></Button>
          <Button asChild size="lg" variant="outline" className="border-primary-foreground/60 bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"><a href={`tel:${site.phone}`}><Phone /><span dir="ltr">{site.phone}</span></a></Button>
        </div>
      </section>
    </main>
  );
}
