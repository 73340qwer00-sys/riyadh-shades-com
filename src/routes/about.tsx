import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/lib/site";
import pergola from "@/assets/pergola.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `من نحن | ${site.name}` },
      { name: "description", content: "تعرف على خبرتنا في تركيب المظلات والسواتر والبرجولات وبيوت الشعر في الرياض." },
      { property: "og:title", content: `من نحن | ${site.name}` },
      { property: "og:description", content: "خبرة طويلة في تركيب المظلات والسواتر في الرياض." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const stats = [["+15", "سنة خبرة"], ["+2000", "مشروع منفذ"], ["10", "سنوات ضمان"]];

function About() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-black">من <span className="text-primary">نحن؟</span></h1>
          <span className="mt-4 block h-0.5 w-10 bg-primary" />
          <p className="mt-6 leading-loose text-muted-foreground">
            {site.name} مؤسسة متخصصة في تصميم وتركيب جميع أنواع المظلات والسواتر والبرجولات وبيوت الشعر والهناجر في {site.city} وما حولها. نستخدم أفضل الخامات ونعمل بفريق فني محترف لنسلمك العمل في الوقت المحدد وبأعلى جودة.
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
        <img src={pergola} alt="برجولة من أعمالنا" width={1600} height={912} className="rounded-sm" />
      </div>
    </main>
  );
}
