import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { roofInsulationService as service, serviceDistrictsNote } from "@/lib/services";
import { pageHead } from "@/lib/seo";
import { site } from "@/lib/site";

const quoteUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(service.quoteMessage)}`;

export const Route = createFileRoute("/roof-insulation-riyadh")({
  head: () =>
    pageHead(
      "/roof-insulation-riyadh",
      `${service.title} | عزل مائي وحراري مع معاينة مجانية | ${site.name}`,
      service.metaDescription,
    ),
  component: RoofInsulationPage,
});

function QuoteButton() {
  return (
    <Button asChild size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90">
      <a href={quoteUrl}>
        <MessageCircle aria-hidden="true" />
        طلب معاينة مجانية
      </a>
    </Button>
  );
}

function RoofInsulationPage() {
  return (
    <main>
      <section className="border-b border-border bg-secondary py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowLeft className="h-4 w-4 rotate-180" aria-hidden="true" />
            الرئيسية
          </Link>
          <h1 className="max-w-2xl text-3xl font-black leading-relaxed text-primary md:text-4xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl leading-9 text-muted-foreground">{service.introduction}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <QuoteButton />
            <Button asChild variant="outline" size="lg">
              <a href={`tel:${site.phone}`}>
                <Phone aria-hidden="true" />
                اتصل الآن
              </a>
            </Button>
            <span className="text-sm font-bold text-muted-foreground">
              معاينة وعرض سعر مجاني —{" "}
              <a dir="ltr" href={`tel:${site.phone}`} className="text-primary">
                {site.phone}
              </a>
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <h2 className="text-2xl font-bold text-primary md:text-3xl">أنواع العزل التي ننفذها</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {service.kinds.map((kind, index) => (
            <article key={kind.title} className="border-t border-border pt-5">
              <span className="text-sm font-bold text-primary">0{index + 1}</span>
              <h3 className="mt-2 text-xl font-bold">{kind.title}</h3>
              <p className="mt-3 leading-8 text-muted-foreground">{kind.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-2xl font-bold text-primary md:text-3xl">متى تحتاج عزل السطح؟</h2>
            <ul className="mt-6 space-y-4">
              {service.signs.map((sign) => (
                <li key={sign} className="flex items-start gap-3 text-sm leading-8">
                  <Check className="mt-2 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {sign}
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-border bg-background p-6">
            <ShieldCheck className="size-8 text-primary" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold text-primary">الضمان</h2>
            <p className="mt-3 text-sm leading-8 text-muted-foreground">{service.warrantyNote}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <h2 className="text-2xl font-bold text-primary md:text-3xl">خطوات عملنا</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {service.steps.map((step, index) => (
            <li key={step} className="border-t border-border pt-5">
              <span className="text-sm font-bold text-primary">{index + 1}</span>
              <p className="mt-2 leading-8 text-muted-foreground">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-border bg-secondary py-14">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-2xl font-bold text-primary md:text-3xl">أسئلة شائعة عن عزل الأسطح</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {service.faq.map((item) => (
              <article key={item.q} className="border-t border-border pt-4">
                <h3 className="text-lg font-bold leading-8">{item.q}</h3>
                <p className="mt-2 text-sm leading-8 text-muted-foreground">{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-xl font-bold text-primary">نخدم أحياء الرياض</h2>
        <p className="mt-4 max-w-3xl text-sm leading-8 text-muted-foreground">{serviceDistrictsNote}</p>
        <p className="mt-4 text-sm font-bold leading-8">
          تحتاج سطحاً جديداً بعد العزل؟{" "}
          <Link to="/tile-roof-riyadh" className="text-primary underline">
            تركيب قرميد أسطح الرياض
          </Link>{" "}
          — ننفذ العزل ثم القرميد في نفس المشروع.
        </p>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="size-4 text-primary" aria-hidden="true" />
          {site.locationLabel}
        </p>
      </section>

      <section className="bg-primary px-5 py-12 text-center text-primary-foreground">
        <h2 className="text-2xl font-bold">احجز معاينة لعزل سطحك</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-primary-foreground/85">
          أرسل موقع السطح وصوره عبر واتساب، ونجهز لك عرض سعر واضحاً يوضح نوع العزل والطبقات
          والمدة.
        </p>
        <p className="mt-4 text-sm">
          واتساب واتصال:{" "}
          <a dir="ltr" href={`tel:${site.phone}`} className="font-bold text-gold">
            {site.phone}
          </a>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <QuoteButton />
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
          >
            <a href={`tel:${site.phone}`}>
              <Phone aria-hidden="true" />
              اتصل الآن
            </a>
          </Button>
        </div>
      </section>
    </main>
  );
}
