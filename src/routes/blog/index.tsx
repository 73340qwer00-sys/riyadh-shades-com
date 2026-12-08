import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Clock, ArrowLeft, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/lib/blog";
import { site } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead(
      "/blog",
      `المدونة | ${site.name}`,
      "مقالات ونصائح عن تركيب المظلات والسواتر والبرجولات واللكسان في الرياض: اختيار التصميم، مقارنة الخامات، وخطوات ما قبل تنفيذ المشروع.",
    ),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <main>
      <section className="bg-secondary py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5">
          <nav className="text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              الرئيسية
            </Link>
            <span className="mx-3">/</span>
            <span>المدونة</span>
          </nav>
          <h1 className="mt-6 text-3xl font-black text-primary md:text-4xl">المدونة</h1>
          <span className="mt-4 block h-0.5 w-10 bg-gold" />
          <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
            مقالات مختصرة عن المظلات والسواتر في {site.city}: كيفية اختيار التصميم، الفروق بين
            الخامات، والتفاصيل التي تهمك قبل تنفيذ المشروع.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card shadow-sm transition-shadow hover:shadow-service"
            >
              <Link to="/blog/$slug" params={{ slug: post.slug }} className="block overflow-hidden">
                <img
                  src={post.img}
                  alt={post.imgAlt}
                  width={800}
                  height={500}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-bold text-primary">{post.category}</span>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="size-3.5 text-gold" />
                    <time dateTime={post.date}>{post.dateLabel}</time>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-3.5 text-gold" />
                    {post.readingMinutes} دقائق قراءة
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-bold leading-8 text-foreground">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="hover:text-primary"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                  {post.excerpt}
                </p>
                <Button
                  asChild
                  variant="link"
                  className="mt-4 h-auto justify-start p-0 text-sm font-bold text-primary"
                >
                  <Link to="/blog/$slug" params={{ slug: post.slug }}>
                    اقرأ المقال
                    <ArrowLeft className="size-4" />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-primary px-5 py-12 text-center text-primary-foreground">
        <h2 className="text-2xl font-bold">لديك سؤال عن مشروعك؟</h2>
        <p className="mt-3 text-sm leading-7 text-primary-foreground/85">
          تواصل معنا لمعاينة الموقع ورفع المقاسات وتحديد الخامة المناسبة.
        </p>
        <Button asChild size="lg" className="mt-6 bg-gold text-gold-foreground hover:bg-gold/90">
          <a href={`https://wa.me/${site.whatsapp}`}>
            <MessageCircle />
            تواصل عبر واتساب
          </a>
        </Button>
      </section>
    </main>
  );
}
