import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, MessageCircle, MapPin, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import logo from "@/assets/riyadh-shades-logo.png.asset.json";

const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/sandwich-panel-riyadh", label: "تركيب سندويتش بنل" },
  { to: "/about", label: "من نحن؟" },
  { to: "/campaign-keywords", label: "كلمات الحملة" },
] as const;

export function SiteBanner() {
  return (
    <div className="overflow-hidden bg-brand-deep text-brand-ink">
      <div className="mx-auto flex max-w-7xl items-center px-4">
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee"><BannerItems /><BannerItems ariaHidden /></div>
        </div>
        <Button asChild size="sm" className="mr-4 shrink-0 rounded-none bg-gold text-gold-foreground hover:bg-gold/90">
          <a href={`tel:${site.phone}`}><Phone className="size-3" />اتصل الآن</a>
        </Button>
      </div>
    </div>
  );
}

function BannerItems({ ariaHidden }: { ariaHidden?: boolean }) {
  const items = [site.name, ...site.banner.services, `اتصل ${site.phone}`];
  return <div aria-hidden={ariaHidden} className="flex shrink-0 items-center gap-6 px-3 py-2 text-xs font-medium">
    {items.map((t) => <span key={t} className="flex shrink-0 items-center gap-2 whitespace-nowrap"><span className="h-1 w-1 rotate-45 bg-gold" aria-hidden="true" />{t}</span>)}
  </div>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-stretch justify-between">
        <Link to="/" className="brand-wedge flex min-w-0 items-center gap-3 bg-background py-3 pr-4 pl-8 text-foreground md:pr-7 md:pl-12">
          <img src={logo.url} alt={`شعار ${site.name}`} width={58} height={58} className="h-12 w-12 shrink-0 object-contain md:h-14 md:w-14" />
          <span className="leading-tight"><span className="block text-base font-black text-primary md:text-xl">{site.brand.bold} {site.brand.accent}</span><span dir="ltr" className="mt-1 block text-sm font-bold text-brand-deep">{site.phone}</span></span>
        </Link>
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-5 px-6 lg:flex">
          {nav.map((n) => <Link key={n.to} to={n.to} className="whitespace-nowrap text-sm font-bold transition-colors hover:text-gold" activeProps={{ className: "text-gold" }} activeOptions={{ exact: true }}>{n.label}</Link>)}
          <Button asChild className="bg-gold font-bold text-gold-foreground hover:bg-gold/90"><a href={`https://wa.me/${site.whatsapp}`}><MessageCircle />اطلب عرض سعر</a></Button>
        </nav>
        <Button variant="ghost" size="icon" aria-label="القائمة" aria-expanded={open} aria-controls="mobile-navigation" className="my-auto ml-4 text-primary-foreground hover:bg-brand-deep hover:text-brand-ink lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav id="mobile-navigation" aria-label="التنقل على الجوال" className="flex flex-col gap-1 border-t border-primary-foreground/20 px-4 py-3 lg:hidden">
        {nav.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 text-sm font-bold" activeProps={{ className: "text-gold" }} activeOptions={{ exact: true }}>{n.label}</Link>)}
        <Button asChild className="mt-2 self-start bg-gold text-gold-foreground hover:bg-gold/90"><a href={`https://wa.me/${site.whatsapp}`}><MessageCircle />اطلب عرض سعر</a></Button>
      </nav>}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-brand-deep text-brand-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div><h3 className="text-2xl font-black">{site.name}</h3><span className="mt-4 block h-0.5 w-12 bg-gold" /><p className="mt-5 text-sm leading-7 text-brand-ink/80">{site.tagline}. جودة في التنفيذ وأسعار منافسة وضمان على جميع الأعمال.</p></div>
        <div><h4 className="mb-5 text-lg font-bold">روابط سريعة</h4><div className="flex flex-col gap-3 text-sm text-brand-ink/80">
          {nav.map(n => <Link key={n.to} to={n.to} className="flex items-center gap-2 hover:text-gold"><ArrowLeft className="size-3" />{n.label}</Link>)}
          <Link to="/privacy" className="hover:text-gold">الخصوصية وخيارات التتبع</Link>
        </div></div>
        <div><h4 className="mb-5 text-lg font-bold">تواصل معنا</h4><div className="space-y-4 text-sm">
          <a href={`tel:${site.phone}`} className="flex items-center gap-3 hover:text-gold"><Phone className="size-4 text-gold" /><span dir="ltr">{site.phone}</span></a>
          <a href={`https://wa.me/${site.whatsapp}`} className="flex items-center gap-3 hover:text-gold"><MessageCircle className="size-4 text-gold" />تواصل عبر واتساب</a>
          <p className="flex items-center gap-3"><MapPin className="size-4 text-gold" />{site.city} — {site.address.streetAddress}</p>
          <a dir="ltr" href={site.url} className="inline-block text-brand-ink/75 hover:text-gold">{new URL(site.url).hostname}</a>
        </div></div>
      </div>
      <p className="border-t border-brand-ink/15 px-4 py-5 text-center text-xs text-brand-ink/70">© {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.</p>
    </footer>
  );
}

export function FloatingContact() {
  return <div className="fixed bottom-5 left-4 z-50 flex flex-col gap-2">
    <Button asChild size="icon" className="h-12 w-12 rounded-full border-2 border-background shadow-lg"><a href={`tel:${site.phone}`} aria-label="اتصال" title="اتصل بنا"><Phone className="size-5" /></a></Button>
    <Button asChild size="icon" className="h-12 w-12 rounded-full border-2 border-background bg-whatsapp text-primary-foreground shadow-lg hover:bg-whatsapp/90"><a href={`https://wa.me/${site.whatsapp}`} aria-label="واتساب" title="تواصل عبر واتساب"><MessageCircle className="size-6" /></a></Button>
  </div>;
}
