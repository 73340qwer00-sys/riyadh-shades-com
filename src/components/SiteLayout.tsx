import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { site } from "@/lib/site";
import logo from "@/assets/riyadh-shades-logo.png.asset.json";

const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/sandwich-panel-riyadh", label: "سندويتش بنل" },
  { to: "/about", label: "من نحن؟" },
  { to: "/campaign-keywords", label: "كلمات الحملة" },
] as const;

export function SiteBanner() {
  const items = [site.name, ...site.banner.services, `اتصل ${site.phone}`];
  return (
    <div className="overflow-hidden border-b border-border bg-secondary">
      <div className="flex w-max animate-marquee">
        <BannerItems />
        <BannerItems ariaHidden />
      </div>
    </div>
  );
}

function BannerItems({ ariaHidden }: { ariaHidden?: boolean }) {
  const items = [site.name, ...site.banner.services, `اتصل ${site.phone}`];
  return (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-center gap-6 px-3 py-2 text-sm font-bold">
      {items.map((t) => (
        <span key={t} className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          <span className="h-1.5 w-1.5 rotate-45 bg-primary" aria-hidden="true" />
          <span className={t === site.name ? "text-primary" : undefined}>{t}</span>
        </span>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="flex min-w-0 items-center gap-2 text-sm font-black leading-tight md:text-xl">
          <img src={logo.url} alt="شعار مضلات سواتر الرياض" width={44} height={44} className="h-11 w-11 shrink-0 rounded-md" />
          <span>{site.brand.bold} <span className="text-primary">{site.brand.accent}</span></span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm text-muted-foreground transition-colors hover:text-primary" activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>
              {n.label}
            </Link>
          ))}
          <a href={`https://wa.me/${site.whatsapp}`} className="rounded-sm bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:opacity-90">اطلب عرض سعر</a>
        </nav>
        <button aria-label="القائمة" className="md:hidden" onClick={() => setOpen(!open)}>
          <span className="block h-0.5 w-6 bg-foreground" /><span className="mt-1.5 block h-0.5 w-6 bg-foreground" /><span className="mt-1.5 block h-0.5 w-6 bg-foreground" />
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-3 border-t border-border px-4 py-4 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="text-muted-foreground" activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-black">{site.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{site.tagline}. جودة في التنفيذ وأسعار منافسة وضمان على جميع الأعمال.</p>
        </div>
        <div>
          <h4 className="font-bold">روابط</h4>
          <div className="mt-2 flex flex-col gap-1 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">الرئيسية</Link>
            <Link to="/sandwich-panel-riyadh" className="hover:text-primary">سندويتش بنل في الرياض</Link>
            <Link to="/about" className="hover:text-primary">من نحن؟</Link>
            <Link to="/campaign-keywords" className="hover:text-primary">كلمات الحملة</Link>
            <Link to="/privacy" className="hover:text-primary">الخصوصية وخيارات التتبع</Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold">تواصل معنا</h4>
          <p className="mt-2 text-sm text-muted-foreground">
            <span dir="ltr" className="inline-block">
              <a dir="ltr" href={`tel:${site.phone}`} className="hover:text-primary">{site.phone}</a>
            </span>
          </p>
          <p className="text-sm text-muted-foreground">
            <span dir="ltr" className="inline-block">
              <a dir="ltr" href="https://riyadhawnings.app" className="hover:text-primary">riyadhawnings.app</a>
            </span>
          </p>
          <p className="text-sm text-muted-foreground">المدينة: {site.city}</p>
        </div>
      </div>
      <p className="border-t border-border py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.</p>
    </footer>
  );
}

export function FloatingContact() {
  return (
    <div className="fixed bottom-4 left-4 z-50 flex flex-col gap-3">
      <a href={`https://wa.me/${site.whatsapp}`} aria-label="واتساب" className="flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-lg">
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.3c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2Z"/></svg>
      </a>
      <a href={`tel:${site.phone}`} aria-label="اتصال" className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>
      </a>
    </div>
  );
}
