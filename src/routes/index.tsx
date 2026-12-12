import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { WorkPhotoCard } from "@/components/WorkPhotoCard";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageCircle,
  Ruler,
  Headphones,
  ShieldCheck,
  MapPin,
  Palette,
  Sun,
  Layers,
  BadgeDollarSign,
  Wrench,
  Check,
} from "lucide-react";
import { site } from "@/lib/site";
import { businessStructuredData, pageHead } from "@/lib/seo";
import {
  slides,
  gallery,
  galleryCategories,
  galleryCategoryLabel,
  type GalleryCategory,
  serviceSectionPhotos,
  servicePages,
  businessFeatures,
} from "@/lib/services";

const GALLERY_PREVIEW_COUNT = 8;

const galleryServiceLinks: Partial<
  Record<GalleryCategory, { to: "/tile-roof-riyadh" | "/skylight-riyadh"; label: string }>
> = {
  "قرميد": { to: "/tile-roof-riyadh", label: "تفاصيل خدمة تركيب القرميد" },
  "سكاي لايت": { to: "/skylight-riyadh", label: "تفاصيل خدمة تركيب السكاي لايت" },
};

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { category?: GalleryCategory } => {
    const category = galleryCategories.find((category) => category === search["category"]);
    return category ? { category } : {};
  },
  head: () => ({
    ...pageHead("/", site.homeTitle, site.homeDescription),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(businessStructuredData()) }],
  }),
  component: Index,
});

function SectionTitle({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mb-6 text-center">
      <h2 className="text-2xl font-black leading-relaxed text-primary md:text-3xl">{title}</h2>
      <span className="mx-auto mt-3 block h-0.5 w-12 bg-gold" />
      {text && (
        <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-muted-foreground md:text-base">
          {text}
        </p>
      )}
    </div>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setI((current) => (current + 1) % slides.length), 6500);
    return () => clearInterval(timer);
  }, [paused]);
  const slide = slides[i];
  return (
    <section
      aria-label="خدماتنا"
      className="hero-frame relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {slides.map((slide, k) => (
        <img
          key={slide.hl}
          src={slide.img}
          alt={slide.hl}
          width={1600}
          height={900}
          fetchPriority={k === 0 ? "high" : "auto"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-overlay" />
      <div className="relative mx-auto flex h-full max-w-6xl items-center px-5 pb-12 md:px-8">
        <div className="max-w-2xl text-right">
          <p className="mb-3 text-sm font-bold text-gold">توريد وتركيب في {site.city}</p>
          <h1 className="text-2xl font-black leading-relaxed text-hero-foreground md:text-4xl">
            {site.name}
          </h1>
          <div key={i} className="animate-fade-up">
            <h2 className="mt-3 text-3xl font-black leading-relaxed text-hero-foreground md:text-5xl">
              {slide?.hl}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-8 text-hero-muted md:text-lg">
              {slide?.text}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-gold font-bold text-gold-foreground hover:bg-gold/90"
            >
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("أرغب بطلب عرض سعر لـ " + (slide?.hl ?? "خدماتكم"))}`}
              >
                <MessageCircle />
                طلب عمل
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-hero-foreground/60 bg-transparent text-hero-foreground hover:bg-hero-foreground hover:text-primary"
            >
              <a href={`tel:${site.phone}`}>
                <Phone />
                اتصل الآن
              </a>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-4 mx-auto flex max-w-6xl items-center justify-between px-5 md:px-8">
        <div className="flex gap-1">
          {slides.map((s, k) => (
            <Button
              key={s.hl}
              variant="ghost"
              size="icon"
              aria-label={`شريحة ${k + 1}`}
              aria-pressed={i === k}
              onClick={() => setI(k)}
              className="size-8 hover:bg-hero-foreground/10"
            >
              <span
                className={`block size-2 rounded-full ${i === k ? "bg-gold" : "bg-hero-foreground/60"}`}
              />
            </Button>
          ))}
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="الشريحة السابقة"
            className="border border-hero-foreground/40 text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"
            onClick={() => setI((i + slides.length - 1) % slides.length)}
          >
            <ChevronRight />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="الشريحة التالية"
            className="border border-hero-foreground/40 text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"
            onClick={() => setI((i + 1) % slides.length)}
          >
            <ChevronLeft />
          </Button>
        </div>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <>
      <section className="bg-background px-5 py-5">
        <div className="mx-auto grid max-w-6xl gap-0 overflow-hidden bg-feature-backdrop text-primary-foreground md:grid-cols-2">
          {[
            {
              icon: ShieldCheck,
              title: "جودة في التنفيذ",
              text: "حلول تتناسب مع متطلبات الموقع واحتياجات العملاء",
            },
            {
              icon: Headphones,
              title: "خدمة العملاء",
              text: "اهتمام وتواصل مباشر من المعاينة وحتى التركيب",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4 px-6 py-5 md:px-10">
              <Icon className="size-9 shrink-0 text-gold" />
              <div>
                <h2 className="text-lg font-bold">{title}</h2>
                <p className="mt-2 text-xs leading-7 text-primary-foreground/85">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <div className="grid items-center gap-7 md:grid-cols-[1.05fr_1fr]">
          <div>
            <h2 className="text-2xl font-black leading-relaxed text-primary md:text-3xl">
              {site.name}
            </h2>
            <span className="mt-4 block h-0.5 w-12 bg-gold" />
            <p className="mt-5 text-sm leading-9 text-muted-foreground">
              مظلات وسواتر في {site.city}، نقدم حلول التظليل وتغطية المساحات بتصاميم تناسب احتياج
              مشروعك. مظلات سيارات للمواقف والمداخل، وبرجولات حديد وتكسية خشبية للجلسات والحدائق،
              وسواتر للأسوار والأحواش والأسطح.
            </p>
            <p className="mt-3 text-sm leading-9 text-muted-foreground">
              توريد وتركيب سندويتش بنل للغرف والملاحق والأسقف، وهناجر ومستودعات بهياكل حديد وتغطيات
              حسب المتطلبات. كما يمكنك الاستفسار عن بيوت الشعر والخيام والشبوك.
            </p>
            <Button asChild variant="link" className="mt-4 px-0 font-bold">
              <Link to="/about">
                المزيد عن نشاطنا
                <ArrowLeft />
              </Link>
            </Button>
          </div>
          <img
            src={serviceSectionPhotos.other.img}
            alt={serviceSectionPhotos.other.alt}
            width={800}
            height={600}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-md object-cover"
          />
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Layers, text: "خامات ومقاسات حسب الطلب" },
            { icon: ShieldCheck, text: "عناية بالتفاصيل والتشطيب" },
            { icon: Palette, text: "تصاميم وألوان متنوعة" },
            { icon: Ruler, text: "معاينة ورفع مقاسات" },
          ].map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center justify-center gap-3 bg-secondary px-4 py-5 text-center"
            >
              <Icon className="size-6 shrink-0 text-primary" />
              <p className="text-xs font-bold leading-6">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-28 py-8 md:py-10">
      <div className="mx-auto max-w-6xl px-5">
        <div className="service-heading mb-6 px-6 py-6 text-center">
          <h2 className="text-2xl font-black md:text-3xl">خدماتنا المميزة</h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-8 text-brand-ink/85">
            تركيب المظلات والسواتر والبرجولات والهناجر والسندويتش بنل والخيام والشبوك؛ خيارات متنوعة
            للمنازل والمنشآت في الرياض.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {servicePages.map((service) => (
            <article
              key={service.path}
              className="service-tile group flex h-full flex-col overflow-hidden rounded-md bg-card"
            >
              <Link
                to={service.path}
                aria-label={`تفاصيل ${service.title}`}
                className="block aspect-[5/4] overflow-hidden"
              >
                <img
                  src={service.img}
                  alt={service.title}
                  width={800}
                  height={640}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col px-4 py-4 text-center">
                <h3 className="text-base font-bold leading-7 text-primary">
                  <Link to={service.path}>{service.title}</Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {service.description}
                </p>
                {"illustration" in service && (
                  <p className="mt-1 text-xs text-muted-foreground">صورة توضيحية للخدمة</p>
                )}
                <Button asChild className="mt-auto self-center bg-gold text-gold-foreground hover:bg-gold/90">
                  <Link to={service.path}>
                    عرض المزيد
                    <ArrowLeft />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
          <article className="service-tile flex h-full flex-col overflow-hidden rounded-md bg-card">
            <Link to="/sandwich-panel-riyadh" className="block aspect-[5/4] overflow-hidden">
              <img
                src={serviceSectionPhotos.other.img}
                alt="تركيب سندويتش بنل"
                width={800}
                height={640}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </Link>
            <div className="flex flex-1 flex-col px-4 py-4 text-center">
              <h3 className="text-base font-bold leading-7 text-primary">تركيب سندويتش بنل</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                غرف وملاحق وأسقف وتقفيل ممرات بألواح سندويتش بنل حسب مساحة ومتطلبات الموقع.
              </p>
              <Button
                asChild
                className="mt-auto self-center bg-gold text-gold-foreground hover:bg-gold/90"
              >
                <Link to="/sandwich-panel-riyadh">
                  عرض المزيد
                  <ArrowLeft />
                </Link>
              </Button>
            </div>
          </article>
        </div>
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-md border border-border bg-card px-6 py-6 text-center md:flex-row md:text-right">
          <div>
            <h3 className="text-lg font-bold leading-8 text-primary">
              <Link to="/roof-insulation-riyadh">عزل اسطح الرياض</Link>
            </h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              شركة عزل اسطح الرياض للعزل المائي والحراري، مع معاينة مجانية وتحديد النوع المناسب
              للسطح.
            </p>
          </div>
          <Button asChild className="shrink-0 bg-gold text-gold-foreground hover:bg-gold/90">
            <Link to="/roof-insulation-riyadh">
              تفاصيل الخدمة
              <ArrowLeft />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const icons = [Layers, Sun, Palette, Check, BadgeDollarSign, Wrench];
  return (
    <section className="bg-secondary py-10">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          title={`مميزات ${site.name}`}
          text="تصاميم ومقاسات تناسب الموقع، وتواصل مباشر لتحديد الخامات والتشطيبات ومتطلبات التنفيذ."
        />
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {businessFeatures.map((feature, i) => {
            const Icon = icons[i] ?? Check;
            return (
              <div key={feature.title} className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-md border border-gold bg-background">
                  <Icon className="size-6 text-primary" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-primary">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-8 text-muted-foreground">{feature.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Gallery({
  cat,
  setCat,
}: {
  cat: GalleryCategory | "الكل";
  setCat: (cat: GalleryCategory | "الكل") => void;
}) {
  const items = cat === "الكل" ? gallery : gallery.filter((work) => work.category === cat);
  const serviceLink = cat === "الكل" ? undefined : galleryServiceLinks[cat];
  // First eight photos only; the button opens the rest of the same category.
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    setExpanded(false);
  }, [cat]);
  const visible = expanded ? items : items.slice(0, GALLERY_PREVIEW_COUNT);
  const remaining = items.length - visible.length;
  return (
    <section id="gallery" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-6 md:py-8">
      <SectionTitle title="معرض أعمالنا" text="صور الأعمال وتفاصيل الخامة والاستخدام." />
      <div className="mb-5 flex flex-wrap justify-center gap-2">
        {(["الكل", ...galleryCategories] as const).map((category) => (
          <Button
            key={category}
            variant="outline"
            aria-pressed={cat === category}
            onClick={() => setCat(category)}
            className={`h-auto rounded-sm px-4 py-2 text-xs font-bold leading-6 ${cat === category ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "text-muted-foreground"}`}
          >
            {galleryCategoryLabel(category)}
          </Button>
        ))}
      </div>
      {serviceLink && (
        <div className="mb-8 text-center">
          <Button asChild variant="outline">
            <Link to={serviceLink.to}>
              {serviceLink.label}
              <ArrowLeft />
            </Link>
          </Button>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((work) => (
          <WorkPhotoCard key={work.img} work={work} compact />
        ))}
      </div>
      {remaining > 0 && (
        <div className="mt-6 text-center">
          <Button
            variant="outline"
            className="font-bold"
            onClick={() => setExpanded(true)}
          >
            عرض المزيد من أعمالنا ({remaining})
          </Button>
        </div>
      )}
      {items.length === 0 && (
        <p className="text-center text-sm leading-8 text-muted-foreground">
          لا توجد صور لهذا التصنيف بعد. تواصل معنا عبر واتساب لإرسال صور أعمالك وإضافتها هنا.
        </p>
      )}
    </section>
  );
}

function Index() {
  const search = Route.useSearch();
  const [cat, setCat] = useState<GalleryCategory | "الكل">(search.category ?? "الكل");
  useEffect(() => {
    setCat(search.category ?? "الكل");
  }, [search.category]);
  return (
    <main>
      <Hero />
      <Gallery cat={cat} setCat={setCat} />
      <Services />
      <Features />
      <Introduction />
      <section className="bg-secondary px-5 py-8">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-2xl font-bold text-primary">نخدم مشاريعك في {site.city}</h2>
          <p className="mt-3 flex items-center justify-center gap-2 text-sm leading-7 text-muted-foreground">
            <MapPin className="size-4 shrink-0" />
            {site.locationLabel}
          </p>
          <Button asChild variant="link" className="mt-2">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("أرغب بتحديد موعد معاينة للموقع")}`}
            >
              تحديد موعد معاينة
              <ArrowLeft />
            </a>
          </Button>
        </div>
      </section>
      <section className="bg-primary px-5 py-10 text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-right">
          <div>
            <p className="text-sm text-gold">مرحبًا، للاستفسار</p>
            <h2 className="mt-2 text-2xl font-bold">تواصل معنا لمناقشة مشروعك</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90">
              <a href={`https://wa.me/${site.whatsapp}`}>
                <MessageCircle />
                طلب عرض سعر
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <a href={`tel:${site.phone}`}>
                <Phone />
                اتصل بنا
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
