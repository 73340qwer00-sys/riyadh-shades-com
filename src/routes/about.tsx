import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/lib/site";
import { pageHead } from "@/lib/seo";
import { serviceSectionPhotos } from "@/lib/services";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "/about",
      `من نحن | ${site.name}`,
      "تعرّف على مظلات سواتر الرياض: مؤسسة متخصصة في تصميم وتركيب المظلات والسواتر والبرجولات وبيوت الشعر والهناجر في الرياض. معاينة على 0546628580.",
    ),
  component: About,
});

const stats = [
  ["معاينة", "ورفع مقاسات"],
  ["تصميم", "حسب الموقع"],
  ["توريد", "وتركيب"],
];

function About() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-black">
            من <span className="text-primary">نحن؟</span>
          </h1>
          <span className="mt-4 block h-0.5 w-10 bg-primary" />
          <p className="mt-6 leading-loose text-muted-foreground">
            {site.name} مؤسسة متخصصة في تصميم وتركيب جميع أنواع المظلات والسواتر والبرجولات وبيوت
            الشعر والهناجر في {site.city} وما حولها. نستخدم أفضل الخامات ونعمل بفريق فني محترف
            لنسلمك العمل في الوقت المحدد وبأعلى جودة.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {stats.map(([n, l]) => (
              <div key={l} className="rounded-sm border border-border bg-card p-4 text-center">
                <div className="text-2xl font-black text-primary">{n}</div>
                <div className="mt-1 text-xs text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <img
          src={serviceSectionPhotos.shades.img}
          alt={serviceSectionPhotos.shades.alt}
          width={1600}
          height={912}
          className="rounded-sm"
        />
      </div>
    </main>
  );
}
