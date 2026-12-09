import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ListFilter, CheckCircle2, Clock3, CirclePause, X, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  campaignKeywords,
  campaignSnapshot,
  filterKeywords,
  matchLabels,
  serviceLabels,
  statusLabels,
  type KeywordService,
  type KeywordStatus,
} from "@/lib/campaign-keywords";
import { pageHead } from "@/lib/seo";
import { site } from "@/lib/site";

export const Route = createFileRoute("/campaign-keywords")({
  head: () =>
    pageHead(
      "/campaign-keywords",
      `كلمات الحملة الإعلانية | ${site.name}`,
      "كلمات حملة قوقل الإعلانية لخدمات المظلات والسواتر في الرياض، مع حالة كل كلمة ونوع المطابقة وتصنيف الخدمة وفق بيانات محفوظة في نوفمبر 2026.",
    ),
  component: CampaignKeywordsPage,
});

const services: (KeywordService | "all")[] = ["all", "panel", "shades", "screens"];
const statuses: (KeywordStatus | "all")[] = ["all", "eligible", "rare", "paused", "removed"];
const statusStyles: Record<KeywordStatus, string> = {
  eligible: "text-success bg-success/10",
  rare: "text-caution bg-caution/10",
  paused: "text-muted-foreground bg-muted",
  removed: "text-destructive bg-destructive/10",
};

function CampaignKeywordsPage() {
  const [query, setQuery] = useState("");
  const [service, setService] = useState<KeywordService | "all">("all");
  const [status, setStatus] = useState<KeywordStatus | "all">("all");
  const filtered = filterKeywords(campaignKeywords, query, service, status);
  const reset = () => {
    setQuery("");
    setService("all");
    setStatus("all");
  };
  const hasFilters = query !== "" || service !== "all" || status !== "all";
  const stats = [
    {
      label: "إجمالي السجل",
      value: campaignKeywords.length,
      Icon: ListFilter,
      tone: "text-foreground",
    },
    {
      label: "مفعّلة ومؤهلة",
      value: filterKeywords(campaignKeywords, "", "all", "eligible").length,
      Icon: CheckCircle2,
      tone: "text-success",
    },
    {
      label: "نادرًا ما تُعرض",
      value: filterKeywords(campaignKeywords, "", "all", "rare").length,
      Icon: Clock3,
      tone: "text-caution",
    },
    {
      label: "موقوفة أو محذوفة",
      value: campaignKeywords.filter(
        (word) => word.status === "paused" || word.status === "removed",
      ).length,
      Icon: CirclePause,
      tone: "text-muted-foreground",
    },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-8 md:pt-12" dir="rtl">
      <header className="border-b border-border pb-6">
        <p className="text-sm font-medium text-primary">
          الحملة الإعلانية · <bdi>{campaignSnapshot.name}</bdi>
        </p>
        <h1 className="mt-2 text-3xl font-black md:text-4xl">كلمات الحملة</h1>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          بيانات محفوظة من <bdi>{campaignSnapshot.source}</bdi> بتاريخ{" "}
          <time dateTime={campaignSnapshot.capturedAt}>{campaignSnapshot.dateLabel}</time> · لا
          تتحدث تلقائيًا
        </p>
      </header>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-6 border-b border-border py-6 md:grid-cols-4">
        {stats.map(({ label, value, Icon, tone }) => (
          <div key={label}>
            <dt className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon className={`size-4 shrink-0 ${tone}`} aria-hidden="true" />
              {label}
            </dt>
            <dd className={`mt-2 text-3xl font-bold tabular-nums ${tone}`}>
              {value.toLocaleString("ar-SA")}
            </dd>
          </div>
        ))}
      </dl>

      <section aria-label="تصفية الكلمات" className="space-y-5 py-6">
        <div className="grid items-end gap-4 md:grid-cols-[1fr_260px]">
          <div>
            <label htmlFor="keyword-search" className="mb-2 block text-sm font-bold">
              البحث عن كلمة
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute right-3 top-3 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="keyword-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ابحث في كلمات الحملة…"
                className="h-11 ps-10 pe-10"
              />
              {query && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-1 top-1"
                  onClick={() => setQuery("")}
                  aria-label="مسح البحث"
                  title="مسح البحث"
                >
                  <X />
                </Button>
              )}
            </div>
          </div>
          <div>
            <label id="status-label" className="mb-2 block text-sm font-bold">
              حالة الكلمة
            </label>
            <Select
              dir="rtl"
              value={status}
              onValueChange={(value) => {
                if (statuses.some((item) => item === value))
                  setStatus(value as KeywordStatus | "all");
              }}
            >
              <SelectTrigger aria-labelledby="status-label" className="h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item === "all" ? "جميع الحالات" : statusLabels[item]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex flex-wrap gap-2" aria-label="الخدمة">
          {services.map((item) => (
            <Button
              key={item}
              variant={service === item ? "default" : "outline"}
              aria-pressed={service === item}
              onClick={() => setService(item)}
            >
              {item === "all" ? "جميع الخدمات" : serviceLabels[item]}
              <span className="text-xs opacity-75">
                {filterKeywords(campaignKeywords, "", item).length.toLocaleString("ar-SA")}
              </span>
            </Button>
          ))}
        </div>
      </section>

      <section aria-label="قائمة كلمات الحملة">
        <div className="mb-3 flex min-h-9 items-center justify-between gap-3">
          <p role="status" className="text-sm text-muted-foreground">
            عرض{" "}
            <strong className="text-foreground">{filtered.length.toLocaleString("ar-SA")}</strong>{" "}
            من {campaignKeywords.length.toLocaleString("ar-SA")} كلمة
          </p>
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={reset}>
              <X />
              إلغاء التصفية
            </Button>
          )}
        </div>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center border-y border-border py-14 text-center">
            <SearchX className="mb-4 size-9 text-muted-foreground" aria-hidden="true" />
            <h2 className="text-lg font-bold">لا توجد كلمات مطابقة</h2>
            <Button variant="outline" className="mt-5" onClick={reset}>
              إلغاء التصفية
            </Button>
          </div>
        ) : (
          <div role="table" aria-label="كلمات الحملة وحالاتها" className="border-y border-border">
            <div
              role="row"
              className="hidden grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1fr)_90px] gap-4 bg-muted px-4 py-3 text-sm font-bold text-muted-foreground md:grid"
            >
              {["الكلمة الرئيسية", "الحالة", "الخدمة", "المطابقة"].map((heading) => (
                <div key={heading} role="columnheader">
                  {heading}
                </div>
              ))}
            </div>
            {filtered.map((keyword) => (
              <div
                key={keyword.id}
                role="row"
                className="grid gap-3 border-b border-border px-4 py-4 last:border-b-0 md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1fr)_90px] md:items-center md:gap-4"
              >
                <div role="cell" className="min-w-0 break-words font-bold leading-7">
                  {keyword.text}
                </div>
                <div role="cell">
                  <span
                    className={`inline-flex items-center gap-2 rounded-sm px-2 py-1 text-xs font-medium ${statusStyles[keyword.status]}`}
                  >
                    <span
                      className="size-1.5 shrink-0 rounded-full bg-current"
                      aria-hidden="true"
                    />
                    {statusLabels[keyword.status]}
                  </span>
                </div>
                <div
                  role="cell"
                  className="flex flex-wrap gap-x-2 text-xs leading-6 text-muted-foreground"
                >
                  {keyword.services.map((item) => (
                    <span key={item}>{serviceLabels[item]}</span>
                  ))}
                </div>
                <div role="cell" className="text-xs text-muted-foreground">
                  <span className="md:hidden">المطابقة: </span>
                  {matchLabels[keyword.matchType]}
                </div>
              </div>
            ))}
          </div>
        )}
        <p className="mt-4 text-xs leading-6 text-muted-foreground">
          السجل يشمل كلمة محذوفة. أهلية الكلمة لا تعني ضمان ظهور الإعلان في كل بحث، وقد ترتبط الكلمة
          بأكثر من خدمة.
        </p>
      </section>
    </main>
  );
}
