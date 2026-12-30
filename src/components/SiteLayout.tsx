import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, MessageCircle, MapPin, ArrowLeft, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { servicePages } from "@/lib/services";
import { VisitorStats } from "@/components/VisitorStats";

export function SiteBanner() {
  return (
    <div className="bg-brand-deep text-brand-ink">
      <div className="mx-auto flex min-h-8 max-w-7xl items-center justify-between gap-3 px-4 text-xs">
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee">
            {[false, true].map((hidden) => (
              <div
                key={String(hidden)}
                aria-hidden={hidden || undefined}
                className="flex shrink-0 items-center gap-6 px-3"
              >
                {[site.name, ...site.banner.services].map((item) => (
                  <span key={item} className="whitespace-nowrap">
                    {item}
                  </span>
                ))}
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
            src="/images/logo-160.png"
            alt="مظلات سواتر الرياض"
            width={224}
            height={160}
            className="h-[52px] w-auto shrink-0 object-contain md:h-14"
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
          <a href="/#gallery" className="px-2 py-6 text-xs font-bold hover:text-gold">
            المعرض
          </a>
          <a href="/#services" className="px-2 py-6 text-xs font-bold hover:text-gold">
            الخدمات
          </a>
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
          <Link
            to="/blog"
            className="px-2 py-6 text-xs font-bold hover:text-gold"
            activeProps={{ className: "text-gold" }}
          >
            المدونة
          </Link>
          <Link
            to="/request"
            className="px-2 py-6 text-xs font-bold hover:text-gold"
            activeProps={{ className: "text-gold" }}
          >
            طلب خدمة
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
              <Link to="/roof-insulation-riyadh" className="block px-3 py-3 text-sm hover:text-gold">
                عزل اسطح الرياض
              </Link>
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
          <a
            href="/#gallery"
            onClick={() => setOpen(false)}
            className="block border-b border-primary-foreground/15 py-3 text-sm font-bold"
          >
            معرض الأعمال
          </a>
          <a
            href="/#services"
            onClick={() => setOpen(false)}
            className="block border-b border-primary-foreground/15 py-3 text-sm font-bold"
          >
            خدماتنا المميزة
          </a>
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
          <Link
            to="/roof-insulation-riyadh"
            onClick={() => setOpen(false)}
            className="block py-3 text-sm font-bold"
          >
            عزل اسطح الرياض
          </Link>
          <Link to="/blog" onClick={() => setOpen(false)} className="block py-3 text-sm font-bold">
            المدونة
          </Link>
          <Link
            to="/request"
            onClick={() => setOpen(false)}
            className="block py-3 text-sm font-bold"
          >
            طلب خدمة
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
            <Link to="/roof-insulation-riyadh" className="block text-sm text-brand-ink/80 hover:text-gold">
              عزل اسطح الرياض
            </Link>
            <Link to="/request" className="block text-sm text-brand-ink/80 hover:text-gold">
              طلب خدمة
            </Link>
            <Link to="/blog" className="block text-sm hover:text-gold">
              المدونة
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
          <VisitorStats />
          <h3 className="mb-5 flex items-center gap-3 text-xl font-bold">
            <span aria-hidden="true" className="h-6 w-1 shrink-0 bg-gold" />
            اتصل بنا
          </h3>
          <div className="space-y-5 text-sm">
            <p className="flex items-start gap-3 leading-7">
              <MapPin className="mt-1 size-4 shrink-0 text-gold" />
              {site.locationLabel}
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
    <div
      aria-label="التواصل المباشر"
      className="floating-contact fixed left-4 z-50 flex flex-col gap-3"
    >
      <Button
        asChild
        variant="contactCall"
        size="icon"
        className="group relative size-14 rounded-full [&_svg]:size-6"
      >
        <a href={`tel:${site.phone}`} aria-label="اتصال" title="اتصل بنا">
          <Phone aria-hidden="true" strokeWidth={1.8} />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-md border border-border bg-background px-3 py-2 text-xs font-bold text-foreground opacity-0 shadow-service transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
          >
            اتصل بنا
          </span>
        </a>
      </Button>
      <Button
        asChild
        variant="contactWhatsapp"
        size="icon"
        className="group relative size-14 rounded-full [&_svg]:size-7"
      >
        <a href={`https://wa.me/${site.whatsapp}`} aria-label="واتساب" title="تواصل عبر واتساب">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.46 0 .1 5.36.1 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.9 11.9 0 0 0 5.8 1.48h.01C18.65 23.84 24 18.48 24 11.9a11.85 11.85 0 0 0-3.48-8.42ZM12.05 21.82a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.48 4.46-9.94 9.95-9.94a9.88 9.88 0 0 1 7.03 2.91A9.88 9.88 0 0 1 22.02 12c0 5.48-4.46 9.82-9.97 9.82Zm5.45-7.45c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.79-1.66-2.09-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.62-.93-2.22-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
          </svg>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-md border border-border bg-background px-3 py-2 text-xs font-bold text-foreground opacity-0 shadow-service transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
          >
            تواصل عبر واتساب
          </span>
        </a>
      </Button>
    </div>
  );
}
