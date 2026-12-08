export type KeywordService = "panel" | "shades" | "screens";
export type KeywordStatus = "eligible" | "rare" | "paused" | "removed";
export type MatchType = "BROAD" | "PHRASE" | "EXACT";
export interface CampaignKeyword {
  id: string;
  text: string;
  status: KeywordStatus;
  matchType: MatchType;
  services: KeywordService[];
}

export const campaignSnapshot = {
  name: "Search-1",
  capturedAt: "2026-11-28",
  dateLabel: "٢٨ نوفمبر ٢٠٢٦",
  source: "Google Ads",
};

export const serviceLabels: Record<KeywordService, string> = {
  panel: "ساندوتش بنل",
  shades: "مظلات",
  screens: "سواتر",
};
export const statusLabels: Record<KeywordStatus, string> = {
  eligible: "مفعّلة · مؤهلة",
  rare: "مفعّلة · نادرًا ما تُعرض",
  paused: "موقوفة",
  removed: "محذوفة",
};
export const matchLabels: Record<MatchType, string> = {
  BROAD: "واسعة",
  PHRASE: "عبارة",
  EXACT: "تامة",
};

// Captured from the complete Search-1 positive keyword inventory on the date above.
// RARELY_SERVED is retained as rare delivery, not assumed to be a policy rejection.
const rows: [string, string, KeywordStatus][] = [
  ["297016006989", "للمظلات والسواتر", "eligible"],
  ["297016007469", "مظلات وسواتر الرياض", "removed"],
  ["297686486066", "تركيب سواتر", "eligible"],
  ["297686486306", "تركيب مظلات الرياض", "eligible"],
  ["297686487066", "سواتر الرياض", "eligible"],
  ["297686487106", "سواتر بلاستيك", "eligible"],
  ["297686487306", "سواتر حديد", "eligible"],
  ["297686487586", "سواتر شرائح حديد", "eligible"],
  ["297686487786", "سواتر قماش", "eligible"],
  ["297686488986", "مظلات سيارات الرياض", "eligible"],
  ["298165940295", "مظلات سيارات", "eligible"],
  ["298165940775", "مظلات وسواتر", "eligible"],
  ["300217919223", "تركيب مظلات سيارات", "eligible"],
  ["300658694828", "مظلات في الرياض", "eligible"],
  ["303261275488", "مظلات لكسان", "eligible"],
  ["311202186888", "تركيب مظلات وسواتر", "eligible"],
  ["312796983971", "مظلات سيارات حديد", "eligible"],
  ["313624965745", "مظلات سواتر", "eligible"],
  ["363100066291", "تركيب ساندوتش بانل", "eligible"],
  ["363757381197", "سعر مظلات السيارات", "eligible"],
  ["392135262853", "مظلات وسواتر في الرياض", "eligible"],
  ["396203388404", "سواتر مظلات", "eligible"],
  ["400951992228", "مظلات وسواتر المدينة", "paused"],
  ["468384583431", "تركيب مظلات في الرياض", "eligible"],
  ["544020164352", "ساندوتش بانل", "eligible"],
  ["544020164872", "غرف ساندوتش بانل", "eligible"],
  ["604236198686", "ساندوتش بنل", "eligible"],
  ["606578749630", "ساندوتش بانل الرياض", "eligible"],
  ["922712029437", "مظلات وسواتر وبرجولات", "eligible"],
  ["1232787240846", "توريد ساندوتش بانل", "eligible"],
  ["1235963013828", "مستودعات ساندوتش بانل", "eligible"],
  ["1992477549743", "تركيب سندويتش بانل", "rare"],
  ["2275459392694", "ساندوتش بنل الرياض", "eligible"],
  ["2484338264356", "غرف سندويتش بانل", "rare"],
  ["2484338264396", "ملاحق سندويتش بانل", "rare"],
  ["2511194104799", "مظلات سواتر سندوتش بانل الرياض", "rare"],
  ["2516631543252", "توريد وتركيب سندويتش بانل", "rare"],
  ["2516631543292", "مستودعات سندويتش بانل", "rare"],
  ["2516631543332", "سعر سندويتش بانل الرياض", "rare"],
  ["2535364343234", "سندويتش بانل مظلات سواتر جلسات مواقف سيارات", "rare"],
];

export const campaignKeywords: CampaignKeyword[] = rows.map(([id, text, status]) => {
  const services: KeywordService[] = [];
  if (/بانل|بنل/.test(text)) services.push("panel");
  if (/مظلات/.test(text)) services.push("shades");
  if (/سواتر/.test(text)) services.push("screens");
  return { id, text, status, services, matchType: "BROAD" };
});

export function normalizeKeyword(text: string) {
  return text
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function filterKeywords(
  keywords: CampaignKeyword[],
  query = "",
  service: KeywordService | "all" = "all",
  status: KeywordStatus | "all" = "all",
) {
  const terms = normalizeKeyword(query).split(" ").filter(Boolean);
  return keywords.filter(
    (keyword) =>
      terms.every((term) => normalizeKeyword(keyword.text).includes(term)) &&
      (service === "all" || keyword.services.includes(service)) &&
      (status === "all" || keyword.status === status),
  );
}
