import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import { gallery, galleryCategoryLabel } from "@/lib/services";

export function WorkPhotoCard({
  work,
  compact = false,
}: {
  work: (typeof gallery)[number];
  compact?: boolean;
}) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card shadow-service">
      <div
        className={`overflow-hidden bg-secondary ${compact ? "aspect-[16/10]" : "aspect-[4/3]"}`}
      >
        <img
          src={work.img}
          alt={work.alt ?? work.title}
          width={800}
          height={600}
          loading="lazy"
          className={`h-full w-full ${work.category === "مظلات لكسان" || work.category === "مظلات مدارس" ? "object-contain" : "object-cover"}`}
        />
      </div>
      <div className={`flex flex-1 flex-col ${compact ? "p-4" : "p-5"}`}>
        <span className="text-xs font-bold text-primary">{galleryCategoryLabel(work.category)}</span>
        <h3 className={`mt-2 font-bold ${compact ? "text-base leading-7" : "text-lg leading-8"}`}>
          {work.title}
        </h3>
        <p className={`mt-2 text-sm text-muted-foreground ${compact ? "leading-6" : "leading-7"}`}>
          {work.description}
        </p>
        <dl
          className={`mt-3 space-y-2 border-t border-border text-sm leading-6 ${compact ? "mb-4 pt-3" : "mb-5 pt-4"}`}
        >
          <div>
            <dt className="font-bold">الخامة</dt>
            <dd className="text-muted-foreground">{work.material}</dd>
          </div>
          <div>
            <dt className="font-bold">الاستخدام</dt>
            <dd className="text-muted-foreground">{work.usage}</dd>
          </div>
        </dl>
        <Button asChild variant="outline" className="mt-auto w-full">
          <a
            href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("أرغب بالاستفسار عن " + work.title + " — " + work.usage)}`}
            aria-label={`استفسار واتساب عن ${work.title}`}
          >
            <MessageCircle />
            استفسار واتساب
          </a>
        </Button>
      </div>
    </article>
  );
}
