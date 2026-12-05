import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, MessageCircle, MapPin, ArrowLeft, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { servicePages } from "@/lib/services";
import logo from "@/assets/riyadh-shades-logo.png.asset.json";

export function SiteBanner() {
  return (
    <div className="bg-brand-deep text-brand-ink">
      <div className="mx-auto flex min-h-8 max-w-7xl items-center justify-between gap-3 px-4 text-xs">
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee">
            {[false, true].map((hidden) => (
              <div key={String(hidden)} aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-6 px-3">
                {[site.name, ...site.banner.services].map((item) => <span key={item} className="whitespace-nowrap">{item}</span>)}
              </div>
            ))}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <a href={`https://wa.me/${site.whatsapp}`} className="hidden items-center gap-2 sm:flex">
            <MessageCircle className="size-3" />
            واتساب
          </a>
          <Button
            asChild
            size="sm"
            className="rounded-none bg-gold text-gold-foreground hover:bg-gold/90"
          >
            <a href={`tel:${site.phone}`}>
              <Phone className="size-3" />
              اتصل الآن
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const primaryServices = servicePages.slice(0, 7);
  return (
    <header className="sticky top-0 z-40 bg-primary text-primary-foreground shadow-service">
      <div className="mx-auto flex max-w-[1500px] items-stretch justify-between">
        <Link
          to="/"
          className="brand-wedge flex min-w-0 shrink-0 items-center gap-2 bg-background py-3 pr-4 pl-7 text-foreground md:pr-5 md:pl-10"
        >
          <img
            src={logo.url}
            alt={`شعار ${site.name}`}
            width={52}
            height={52}
            className="size-11 shrink-0 object-contain md:size-12"
          />
          <span className="leading-tight">
            <span className="block text-sm font-black text-primary md:text-base">
              {site.brand.bold} {site.brand.accent}
            </span>
            <span dir="ltr" className="mt-2 block text-xs font-bold text-brand-deep">
              {site.phone}
            </span>
          </span>
        </Link>
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden flex-1 items-center justify-center gap-0 px-2 xl:flex"
        >
          <Link
            to="/"
            activeOptions={{ exact: true }}
            activeProps={{ className: "text-gold" }}
            className="px-2 py-6 text-xs font-bold hover:text-gold"
          >
            الرئيسية
          </Link>
          {primaryServices.map((s) => (
            <Link
              key={s.path}
              to={s.path}
              className="px-2 py-6 text-xs font-bold hover:text-gold"
              activeProps={{ className: "text-gold" }}
            >
              {s.title.replace(" الرياض", "")}
            </Link>
          ))}
          <Link
            to="/sandwich-panel-riyadh"
            className="px-2 py-6 text-xs font-bold hover:text-gold"
            activeProps={{ className: "text-gold" }}
          >
            سندويتش بنل
          </Link>
          <div className="group relative">
            <Button
              variant="ghost"
              className="rounded-none text-xs font-bold hover:bg-brand-deep hover:text-gold"
            >
              المزيد
              <ChevronDown />
            </Button>
            <div className="absolute left-0 top-full hidden w-52 border-t-2 border-gold bg-brand-deep p-3 shadow-service group-hover:block group-focus-within:block">
              {servicePages.slice(7).map((s) => (
                <Link key={s.path} to={s.path} className="block px-3 py-3 text-sm hover:text-gold">
                  {s.title.replace(" الرياض", "")}
                </Link>
              ))}
              <Link to="/about" className="block px-3 py-3 text-sm hover:text-gold">
                من نحن
              </Link>
              <Link to="/campaign-keywords" className="block px-3 py-3 text-sm hover:text-gold">
                كلمات الحملة
              </Link>
            </div>
          </div>
        </nav>
        <Button
          variant="ghost"
          size="icon"
          aria-label="القائمة"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="my-auto ml-4 text-primary-foreground hover:bg-brand-deep hover:text-brand-ink xl:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="التنقل على الجوال"
          className="max-h-[70svh] overflow-y-auto border-t border-primary-foreground/20 px-5 py-4 xl:hidden"
        >
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="block border-b border-primary-foreground/15 py-3 text-sm font-bold"
          >
            الرئيسية
          </Link>
          {servicePages.map((s) => (
            <Link
              key={s.path}
              to={s.path}
              onClick={() => setOpen(false)}
              className="block border-b border-primary-foreground/15 py-3 text-sm font-bold"
            >
              {s.title}
            </Link>
          ))}
          <Link
            to="/sandwich-panel-riyadh"
            onClick={() => setOpen(false)}
            className="block py-3 text-sm font-bold"
          >
            تركيب سندويتش بنل
          </Link>
          <Link to="/about" onClick={() => setOpen(false)} className="block py-3 text-sm">
            من نحن
          </Link>
          <Link
            to="/campaign-keywords"
            onClick={() => setOpen(false)}
            className="block py-3 text-sm"
          >
            كلمات الحملة
          </Link>
          <Button asChild className="mt-3 bg-gold text-gold-foreground hover:bg-gold/90">
            <a href={`https://wa.me/${site.whatsapp}`}>
              <MessageCircle />
              طلب عرض سعر
            </a>
          </Button>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-brand-deep text-brand-ink">
      <div className="mx-auto grid max-w-7xl gap-9 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <h3 className="text-xl font-bold">نبذة عنا</h3>
          <span className="mt-3 block h-0.5 w-10 bg-gold" />
          <h4 className="mt-5 text-lg font-bold">{site.name}</h4>
          <p className="mt-3 text-sm leading-8 text-brand-ink/80">
            {site.tagline}. توريد وتركيب مظلات السيارات والسواتر والبرجولات والهناجر والسندويتش بنل
            بمقاسات وتشطيبات تناسب احتياج مشروعك.
          </p>
        </div>
        <div>
          <h3 className="mb-5 text-xl font-bold">الأقسام</h3>
          <div className="space-y-3">
            {servicePages.slice(0, 5).map((s) => (
              <Link
                key={s.path}
                to={s.path}
                className="flex items-center gap-2 text-sm text-brand-ink/80 hover:text-gold"
              >
                <ArrowLeft className="size-3 shrink-0" />
                {s.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-xl font-bold">خدمات وروابط</h3>
          <div className="space-y-3">
            {servicePages.slice(5).map((s) => (
              <Link
                key={s.path}
                to={s.path}
                className="block text-sm text-brand-ink/80 hover:text-gold"
              >
                {s.title}
              </Link>
            ))}
            <Link to="/sandwich-panel-riyadh" className="block text-sm hover:text-gold">
              تركيب سندويتش بنل
            </Link>
            <Link to="/about" className="block text-sm hover:text-gold">
              من نحن
            </Link>
            <Link to="/privacy" className="block text-sm hover:text-gold">
              الخصوصية وخيارات التتبع
            </Link>
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-xl font-bold">اتصل بنا</h3>
          <div className="space-y-5 text-sm">
            <p className="flex items-start gap-3 leading-7">
              <MapPin className="mt-1 size-4 shrink-0 text-gold" />
              {site.city} — {site.address.streetAddress}
            </p>
            <a href={`tel:${site.phone}`} className="flex items-center gap-3 hover:text-gold">
              <Phone className="size-4 text-gold" />
              <span dir="ltr">{site.phone}</span>
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              className="flex items-center gap-3 hover:text-gold"
            >
              <MessageCircle className="size-4 text-gold" />
              تواصل عبر واتساب
            </a>
            <a dir="ltr" href={site.url} className="inline-block text-brand-ink/75 hover:text-gold">
              {new URL(site.url).hostname}
            </a>
          </div>
        </div>
      </div>
      <p className="border-t border-brand-ink/15 px-4 py-5 text-center text-xs leading-6 text-brand-ink/70">
        جميع الحقوق محفوظة © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 left-4 z-50 flex flex-col gap-3">
      <Button
        asChild
        size="icon"
        className="size-12 rounded-full border-2 border-background shadow-lg"
      >
        <a href={`tel:${site.phone}`} aria-label="اتصال" title="اتصل بنا">
          <Phone className="size-5" />
        </a>
      </Button>
      <Button
        asChild
        size="icon"
        className="size-12 rounded-full border-2 border-background bg-whatsapp text-primary-foreground shadow-lg hover:bg-whatsapp/90"
      >
        <a href={`https://wa.me/${site.whatsapp}`} aria-label="واتساب" title="تواصل عبر واتساب">
          <MessageCircle className="size-6" />
        </a>
      </Button>
    </div>
  );
}
