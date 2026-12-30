import { site } from "@/lib/site";

// خيارات الخدمة في صفحة طلب الخدمة — تتبع أسماء الخدمات المعتمدة في الموقع.
export const requestServiceOptions = [
  "مظلات سيارات",
  "مظلات لكسان",
  "مظلات مدارس",
  "سواتر",
  "برجولات",
  "هناجر",
  "سندويتش بنل",
  "خيام وبيوت شعر",
  "شبوك زراعية",
  "قرميد",
  "المجالس الخارجية والزجاجية",
  "عزل أسطح",
  "ترميم وصيانة",
  "أخرى",
] as const;

export type RequestService = (typeof requestServiceOptions)[number];

export interface ServiceRequestInput {
  name: string;
  phone: string;
  service: string;
  district: string;
  details: string;
}

export type ServiceRequestErrors = Partial<Record<keyof ServiceRequestInput, string>>;

const SAUDI_PHONE_RE = /^(?:(?:\+|00)966|0)?(5\d{8})$/;

// يرجع رقم الجوال بصيغة محلية 05xxxxxxxx، أو null إذا لم يكن رقماً سعودياً صحيحاً.
export function normalizeSaudiPhone(raw: string): string | null {
  const digits = raw.replace(/[\s\-()]/g, "");
  const match = SAUDI_PHONE_RE.exec(digits);
  return match ? `0${match[1]}` : null;
}

export function validateServiceRequest(input: ServiceRequestInput): ServiceRequestErrors {
  const errors: ServiceRequestErrors = {};
  const name = input.name.trim();
  if (name.length < 2) {
    errors.name = "اكتب الاسم كاملاً (حرفان على الأقل).";
  } else if (name.length > 80) {
    errors.name = "الاسم طويل جداً.";
  }

  if (!normalizeSaudiPhone(input.phone)) {
    errors.phone = "اكتب رقم جوال سعودي صحيح مثل 05xxxxxxxx.";
  }

  if (!requestServiceOptions.some((option) => option === input.service)) {
    errors.service = "اختر الخدمة المطلوبة.";
  }

  if (input.district.trim().length > 120) {
    errors.district = "اسم الحي أو الموقع طويل جداً.";
  }

  if (input.details.trim().length > 1000) {
    errors.details = "التفاصيل طويلة جداً (الحد 1000 حرف).";
  }

  return errors;
}

export function buildServiceRequestMessage(input: ServiceRequestInput): string {
  const phone = normalizeSaudiPhone(input.phone) ?? input.phone.trim();
  const lines = [
    `طلب خدمة جديد من موقع ${site.name}`,
    `الاسم: ${input.name.trim()}`,
    `رقم الجوال: ${phone}`,
    `الخدمة: ${input.service.trim()}`,
  ];
  const district = input.district.trim();
  const details = input.details.trim();
  if (district) lines.push(`الحي / الموقع: ${district}`);
  if (details) lines.push(`تفاصيل الطلب: ${details}`);
  return lines.join("\n");
}

export function buildServiceRequestWhatsAppUrl(input: ServiceRequestInput): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(buildServiceRequestMessage(input))}`;
}
