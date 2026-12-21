import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, Clock, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts, getBlogPost } from "@/lib/blog";
import { site } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const post = getBlogPost(params.slug);
    const path = `/blog/${params.slug}` as `/${string}`;
    return post
      ? pageHead(path, `${post.title} | ${site.name}`, post.metaDescription)
      : pageHead(path, `المقال غير موجود | ${site.name}`, "المقال المطلوب غير متوفر.");
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { slug } = Route.useParams();
  const post = getBlogPost(slug);
  if (!post) throw notFound();

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <main>
      <section className="relative overflow-hidden py-14 md:py-20">
        <img
          src={post.img}
          alt={post.imgAlt}
          width={1600}
          height={900}
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-overlay" />
        <div className="relative mx-auto max-w-4xl px-5 text-hero-foreground">
          <nav className="text-sm text-hero-muted">
            <Link to="/" className="hover:text-gold">
              الرئيسية
            </Link>
            <span className="mx-3">/</span>
            <Link to="/blog" className="hover:text-gold">
              المدونة
            </Link>
            <span className="mx-3">/</span>
            <span>{post.category}</span>
          </nav>
          <h1 className="mt-5 text-3xl font-black leading-relaxed md:text-4xl">{post.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-hero-muted">
            <span className="flex items-center gap-2">
              <CalendarDays className="size-4 text-gold" />
              <time dateTime={post.date}>{post.dateLabel}</time>
            </span>
            <span className="flex items-center gap-2">
              <Clock className="size-4 text-gold" />
              {post.readingMinutes} دقائق قراءة
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-12">
        <p className="border-r-2 border-gold bg-secondary p-5 leading-8 text-foreground">
          {post.intro}
        </p>

        <div className="mt-10 space-y-10">
          {post.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-xl font-bold text-primary md:text-2xl">{section.heading}</h2>
              <div className="mt-4 space-y-4 leading-8 text-muted-foreground">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.list && (
                <ul className="mt-4 space-y-2">
                  {section.list.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-7">
                      <span className="mt-3 size-1.5 shrink-0 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {section.subsections && (
                <div className="mt-6 space-y-6">
                  {section.subsections.map((sub) => (
                    <div key={sub.heading}>
                      <h3 className="text-lg font-bold text-primary">{sub.heading}</h3>
                      {sub.paragraphs && (
                        <div className="mt-3 space-y-4 leading-8 text-muted-foreground">
                          {sub.paragraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                          ))}
                        </div>
                      )}
                      {sub.list && (
                        <ul className="mt-4 space-y-2">
                          {sub.list.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm leading-7">
                              <span className="mt-3 size-1.5 shrink-0 rounded-full bg-gold" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary"
          >
            <ArrowLeft className="size-4 rotate-180" />
            العودة إلى المدونة
          </Link>
          <Button asChild variant="outline">
            <Link to={post.servicePath}>
              تصفح خدمة {post.serviceLabel}
              <ArrowLeft />
            </Link>
          </Button>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-secondary py-12">
          <div className="mx-auto max-w-4xl px-5">
            <h2 className="text-xl font-bold text-primary">مقالات ذات صلة</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to="/blog/$slug"
                  params={{ slug: item.slug }}
                  className="flex gap-4 rounded-sm border border-border bg-card p-3 transition-shadow hover:shadow-service"
                >
                  <img
                    src={item.img}
                    alt={item.imgAlt}
                    width={200}
                    height={150}
                    loading="lazy"
                    className="size-24 shrink-0 rounded-sm object-cover"
                  />
                  <div className="min-w-0">
                    <time dateTime={item.date} className="text-xs text-muted-foreground">
                      {item.dateLabel}
                    </time>
                    <h3 className="mt-1 text-sm font-bold leading-6 hover:text-primary">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-primary px-5 py-12 text-center text-primary-foreground">
        <h2 className="text-2xl font-bold">تحتاج عرض سعر لمشروعك؟</h2>
        <p className="mt-3 text-sm leading-7 text-primary-foreground/85">
          نخدم مشاريع المظلات والسواتر في {site.city}. تواصل معنا للمعاينة ورفع المقاسات.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild className="bg-gold text-gold-foreground hover:bg-gold/90">
            <a href={`https://wa.me/${site.whatsapp}`}>
              <MessageCircle />
              واتساب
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
      </section>
    </main>
  );
}
