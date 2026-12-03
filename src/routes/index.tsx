import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { businessStructuredData, pageHead } from "@/lib/seo";
import { slides, gallery, galleryCategories, type GalleryCategory, shadeTypes, screenTypes, otherTypes, serviceSectionPhotos } from "@/lib/services";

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
      <h2 className="text-3xl font-black md:text-4xl">{a} <span className="text-primary">{b}</span></h2>
      <span className="mx-auto mt-4 block h-0.5 w-10 bg-primary" />
    </div>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative h-[80vh] min-h-[480px] overflow-hidden">
      {slides.map((s, k) => (
        <img key={k} src={s.img} alt={s.hl} width={1600} height={912} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 bg-overlay" />
      <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-4">
        <div key={i} className="max-w-xl animate-fade-up">
          <p className="text-2xl font-bold md:text-4xl">نقوم بعمل جميع</p>
          <h1 className="mt-2 text-4xl font-black leading-tight md:text-6xl">
            {slides[i]?.pre} <span className="text-primary">{slides[i]?.hl}</span>
          </h1>
          <p className="mt-4 text-muted-foreground md:text-lg">{slides[i]?.text}</p>
          <a href={`https://wa.me/${site.whatsapp}`} className="mt-6 inline-block rounded-sm bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">{slides[i]?.cta}</a>
        </div>
        <div className="absolute bottom-8 flex gap-3">
          {slides.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`شريحة ${k + 1}`} className={`h-10 w-10 rounded-full border text-xs transition ${k === i ? "border-primary text-primary" : "border-border text-foreground"}`}>
              0{k + 1}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function TypeList({ title, hl, items, photo, onSelectGallery }: { title: string; hl: string; items: string[]; photo: { img: string; alt: string }; onSelectGallery?: (category: GalleryCategory) => void }) {
  return (
    <div className="overflow-hidden rounded-sm border border-border bg-card">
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
    <section id="gallery" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20">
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
          <article key={w.title + k} className="flex min-w-0 flex-col overflow-hidden rounded-sm border border-border bg-card">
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
      <Gallery cat={cat} setCat={setCat} />
      <section className="bg-card/40 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle a="اعمال" b="متنوعة" />
          <div className="grid gap-6 md:grid-cols-3">
            <TypeList title="اعمال" hl="المظلات" items={shadeTypes} photo={serviceSectionPhotos.shades} onSelectGallery={showGallery} />
            <TypeList title="اعمال" hl="السواتر" items={screenTypes} photo={serviceSectionPhotos.screens} />
            <TypeList title="اعمال" hl="اخرى" items={otherTypes} photo={serviceSectionPhotos.other} />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h2 className="text-3xl font-black md:text-4xl">تبي <span className="text-primary">عرض سعر</span> مجاني؟</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">تواصل معنا الآن ونزورك للمعاينة وأخذ المقاسات بدون أي تكلفة.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={`https://wa.me/${site.whatsapp}`} className="rounded-sm bg-whatsapp px-6 py-3 font-bold text-primary-foreground">مراسلتنا واتساب</a>
          <a href={`tel:${site.phone}`} className="rounded-sm bg-primary px-6 py-3 font-bold text-primary-foreground">اتصل بنا</a>
        </div>
      </section>
    </main>
  );
}
