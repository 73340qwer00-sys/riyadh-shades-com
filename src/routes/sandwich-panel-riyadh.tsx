import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { gallery, sandwichPanelService as service } from "@/lib/services";
import { pageHead } from "@/lib/seo";
import { site } from "@/lib/site";

const photos = gallery.filter((work) => work.category === "سندويتش بنل");
const quoteUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(service.quoteMessage)}`;

export const Route = createFileRoute("/sandwich-panel-riyadh")({
  head: () =>
    pageHead(
      "/sandwich-panel-riyadh",
      `${service.title} | غرف وأسقف وممرات | ${site.name}`,
      service.metaDescription,
    ),
  component: SandwichPanelPage,
});

function QuoteButton() {
  return (
    <Button asChild size="lg">
      <a href={quoteUrl}>
        <MessageCircle aria-hidden="true" />
        طلب عرض سعر
      </a>
    </Button>
  );
}

function SandwichPanelPage() {
  return (
    <main>
      <section className="relative flex min-h-[420px] items-center overflow-hidden border-b border-border md:min-h-[500px]">
        {photos[0] && (
          <img
            src={photos[0].img}
            alt={photos[0].title}
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />
        )}
        <div className="absolute inset-0 bg-overlay" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-foreground">
            <ArrowLeft className="h-4 w-4 rotate-180" aria-hidden="true" />
            الرئيسية
          </Link>
          <h1 className="max-w-xl text-4xl font-black leading-tight md:text-5xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground">
            {service.introduction}
          </p>
          <div className="mt-7">
            <QuoteButton />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 className="text-3xl font-black">
          استخدامات <span className="text-primary">السندويتش بنل</span>
        </h2>
        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {service.uses.map((item, index) => (
            <article key={item.title} className="border-t border-border pt-5">
              <img
                src={item.img}
                alt={item.title}
                width={800}
                height={600}
                loading="lazy"
                className="mb-5 aspect-[4/3] w-full rounded-sm object-cover"
              />
              <span className="text-sm font-bold text-primary">0{index + 1}</span>
              <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-black">
            مزايا <span className="text-primary">السندويتش بنل</span>
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {service.benefits.map((item) => (
              <article key={item.title} className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 className="text-3xl font-black">
          من <span className="text-primary">تنفيذنا</span> في الرياض
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          نماذج من أعمال الساندويتش بنل المنفذة داخل الرياض، بغرف وأسقف ومظلات تُحدَّد
          مواصفاتها بحسب الموقع وطبيعة الاستخدام.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6">
          {service.projects.map((project) => (
            <figure key={project.title} className="flex flex-col">
              <img
                src={project.img}
                alt={project.alt}
                width={project.width}
                height={project.height}
                loading="lazy"
                className="aspect-square w-full rounded-sm object-cover"
              />
              <figcaption className="mt-3 text-base font-bold leading-snug sm:text-lg">
                {project.title}
              </figcaption>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.text}
              </p>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl border-t border-border px-4 py-14 md:py-20">
        <h2 className="text-3xl font-black">
          من <span className="text-primary">أعمالنا</span>
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {photos.map((photo) => (
            <figure key={photo.title}>
              <img
                src={photo.img}
                alt={photo.title}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-sm object-cover"
              />
              <figcaption className="mt-3 text-lg font-bold">{photo.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-black">
            مناطق الخدمة في <span className="text-primary">الرياض</span>
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.areas.map((area) => (
              <li key={area} className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                {area}
              </li>
            ))}
          </ul>
          <p className="mt-7 max-w-3xl leading-relaxed text-muted-foreground">{service.areaNote}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 text-center md:py-20">
        <h2 className="text-3xl font-black">
          عرض سعر لمشروع <span className="text-primary">سندويتش بنل</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
          أرسل موقع المشروع والمقاسات التقريبية وصور المكان لتحديد المتطلبات والتكلفة المناسبة.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <QuoteButton />
          <Button asChild variant="outline" size="lg">
            <a href={`tel:${site.phone}`}>
              <Phone aria-hidden="true" />
              اتصل بنا
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
}
