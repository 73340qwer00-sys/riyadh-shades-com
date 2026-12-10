import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { WorkPhotoCard } from "@/components/WorkPhotoCard";
import { ArrowLeft, Check, MessageCircle, Phone } from "lucide-react";
import { gallery, serviceDistrictsNote, servicePages } from "@/lib/services";
import { site } from "@/lib/site";

const relatedServices = [
  { to: "/skylight-riyadh", label: "تركيب سكاي لايت الرياض" },
  { to: "/tile-roof-riyadh", label: "تركيب قرميد أسطح الرياض" },
  { to: "/roof-insulation-riyadh", label: "عزل اسطح الرياض" },
  { to: "/pergolas-riyadh", label: "تركيب برجولات الرياض" },
  { to: "/hangars-riyadh", label: "مقاول هناجر الرياض" },
  { to: "/maintenance-riyadh", label: "خدمات الترميم والصيانة" },
] as const;

const relatedPaths: string[] = [
  "/skylight-riyadh",
  "/tile-roof-riyadh",
  "/pergolas-riyadh",
  "/hangars-riyadh",
  "/maintenance-riyadh",
];

export function ServicePage({ service }: { service: (typeof servicePages)[number] }) {
  const category = "category" in service ? service.category : undefined;
  const photos = category ? gallery.filter((photo) => photo.category === category) : [];
  return (
    <main>
      <section className="relative overflow-hidden py-16 md:py-24">
        <img
          src={service.img}
          alt={service.title}
          width={1600}
          height={900}
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-overlay" />
        <div className="relative mx-auto max-w-6xl px-5 text-hero-foreground">
          <Link to="/" className="text-sm text-hero-muted">
            الرئيسية
          </Link>
          <span className="mx-3">/</span>
          <span className="text-sm">{service.title}</span>
          <h1 className="mt-6 max-w-3xl text-3xl font-black leading-relaxed md:text-4xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-2xl leading-8 text-hero-muted">{service.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild className="bg-gold text-gold-foreground hover:bg-gold/90">
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("أرغب بعرض سعر: " + service.title)}`}
              >
                <MessageCircle />
                طلب عرض سعر
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-hero-foreground bg-transparent text-hero-foreground hover:bg-hero-foreground hover:text-primary"
            >
              <a href={`tel:${site.phone}`}>
                <Phone />
                اتصل الآن
              </a>
            </Button>
          </div>
          {"illustration" in service && (
            <p className="mt-5 text-xs text-hero-muted">
              صورة توضيحية للخدمة، وليست من معرض أعمالنا.
            </p>
          )}
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold text-primary">تفاصيل {service.title}</h2>
          <p className="mt-5 leading-8 text-muted-foreground">{service.description}</p>
          <ul className="mt-6 space-y-4">
            {service.details.map((detail) => (
              <li key={detail} className="flex items-start gap-3 text-sm leading-8">
                <Check className="mt-2 size-4 shrink-0 text-primary" />
                {detail}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-8 text-muted-foreground">
            نخدم المشاريع في {site.city}. تُحدد الخامات والمقاسات وموعد التنفيذ والتكلفة بعد معرفة
            متطلبات موقعك.
          </p>
        </div>
        <aside className="border-r-2 border-gold bg-secondary p-6">
          <h2 className="text-xl font-bold text-primary">الأنواع والاستخدامات</h2>
          <ul className="mt-5 space-y-3">
            {service.types.map((type) => (
              <li key={type}>
                <Button
                  asChild
                  variant="link"
                  className="h-auto justify-start whitespace-normal p-0 text-sm"
                >
                  <a
                    href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("أرغب بالاستفسار عن " + type)}`}
                  >
                    <ArrowLeft className="size-3" />
                    {type}
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </aside>
      </section>
      {"steps" in service && (
        <section className="border-t border-border bg-card py-12">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-2xl font-bold text-primary">خطوات التنفيذ</h2>
            <ol className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {service.steps.map((step, index) => (
                <li key={step} className="border-t border-border pt-4">
                  <span className="text-sm font-bold text-primary">{index + 1}</span>
                  <p className="mt-2 text-sm leading-8 text-muted-foreground">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      {"prices" in service && (
        <section className="mx-auto max-w-6xl px-5 py-12">
          <h2 className="text-2xl font-bold text-primary">أسعار تقديرية</h2>
          <p className="mt-3 text-sm leading-8 text-muted-foreground">
            الأسعار التالية تقديرية وتتغير حسب المساحة والموقع وحالة السطح. السعر النهائي يظهر في
            عرض السعر بعد المعاينة.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-right text-sm">
              <thead>
                <tr className="bg-secondary">
                  <th className="border border-border px-4 py-3 font-bold">البند</th>
                  <th className="border border-border px-4 py-3 font-bold">السعر التقديري</th>
                </tr>
              </thead>
              <tbody>
                {service.prices.map((row) => (
                  <tr key={row.item}>
                    <td className="border border-border px-4 py-3">{row.item}</td>
                    <td className="border border-border px-4 py-3 text-muted-foreground">
                      {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-2xl font-bold text-primary">أسئلة شائعة عن {service.title}</h2>
        <div className="mt-7 grid gap-6 sm:grid-cols-2">
          {service.faq.map((item) => (
            <article key={item.q} className="border-t border-border pt-4">
              <h3 className="text-lg font-bold leading-8">{item.q}</h3>
              <p className="mt-2 text-sm leading-8 text-muted-foreground">{item.a}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-border bg-secondary py-10">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-xl font-bold text-primary">نخدم أحياء الرياض</h2>
          <p className="mt-4 max-w-3xl text-sm leading-8 text-muted-foreground">
            {serviceDistrictsNote}
          </p>
          {relatedPaths.includes(service.path) && (
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
              {relatedServices
                .filter((item) => item.to !== service.path)
                .map((item) => (
                  <Link key={item.to} to={item.to} className="text-primary underline">
                    {item.label}
                  </Link>
                ))}
            </div>
          )}
        </div>
      </section>
      {photos.length > 0 && (
        <section className="bg-secondary py-14">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="mb-8 text-center text-2xl font-bold text-primary">
              من أعمالنا في {service.title}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((work) => (
                <WorkPhotoCard key={work.img} work={work} />
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button asChild variant="outline">
                <Link to="/" hash="gallery" search={category ? { category } : {}}>
                  معرض الأعمال الكامل
                  <ArrowLeft />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}
      <section className="bg-primary px-5 py-12 text-center text-primary-foreground">
        <h2 className="text-2xl font-bold">للاستفسار عن {service.title}</h2>
        <p className="mt-4 text-sm text-primary-foreground/85">
          معاينة وعرض سعر مجاني — واتساب واتصال:{" "}
          <a dir="ltr" href={`tel:${site.phone}`} className="font-bold text-gold">
            {site.phone}
          </a>
        </p>
        <Button asChild size="lg" className="mt-6 bg-gold text-gold-foreground hover:bg-gold/90">
          <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(service.title)}`}>
            <MessageCircle />
            تواصل معنا
          </a>
        </Button>
      </section>
    </main>
  );
}
