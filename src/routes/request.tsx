import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { pageHead } from "@/lib/seo";
import { site } from "@/lib/site";
import {
  buildServiceRequestWhatsAppUrl,
  requestServiceOptions,
  validateServiceRequest,
  type ServiceRequestErrors,
  type ServiceRequestInput,
} from "@/lib/service-request";

export const Route = createFileRoute("/request")({
  head: () =>
    pageHead(
      "/request",
      `طلب خدمة | ${site.name}`,
      "سجّل طلب خدمة مظلات أو سواتر أو برجولات أو هناجر في الرياض: اكتب الاسم ورقم الجوال والخدمة المطلوبة، ويُرسل طلبك مباشرة إلى واتساب.",
    ),
  component: ServiceRequestPage,
});

const emptyForm: ServiceRequestInput = {
  name: "",
  phone: "",
  service: "",
  district: "",
  details: "",
};

function ServiceRequestPage() {
  const [form, setForm] = useState<ServiceRequestInput>(emptyForm);
  const [errors, setErrors] = useState<ServiceRequestErrors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const update = (field: keyof ServiceRequestInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSentUrl(null);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateServiceRequest(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSentUrl(null);
      return;
    }
    const url = buildServiceRequestWhatsAppUrl(form);
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const reset = () => {
    setForm(emptyForm);
    setErrors({});
    setSentUrl(null);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <header className="border-b border-border pb-6">
        <p className="text-sm font-medium text-primary">{site.name}</p>
        <h1 className="mt-2 text-3xl font-black md:text-4xl">
          طلب <span className="text-primary">خدمة</span>
        </h1>
        <p className="mt-4 leading-8 text-muted-foreground">
          اكتب اسمك ورقم جوالك والخدمة المطلوبة، ثم اضغط «إرسال الطلب». يُفتح واتساب برسالة جاهزة
          فيها بيانات طلبك، وترسلها لنا لإكمال المعاينة وعرض السعر.
        </p>
      </header>

      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-6">
        <div>
          <Label htmlFor="request-name" className="mb-2 block font-bold">
            الاسم <span className="text-destructive">*</span>
          </Label>
          <Input
            id="request-name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="الاسم الكامل"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "request-name-error" : undefined}
            className="h-11"
          />
          {errors.name && (
            <p id="request-name-error" role="alert" className="mt-2 text-sm text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="request-phone" className="mb-2 block font-bold">
            رقم الجوال <span className="text-destructive">*</span>
          </Label>
          <Input
            id="request-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            dir="ltr"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="05xxxxxxxx"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "request-phone-error" : undefined}
            className="h-11 text-right"
          />
          {errors.phone && (
            <p id="request-phone-error" role="alert" className="mt-2 text-sm text-destructive">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <Label id="request-service-label" className="mb-2 block font-bold">
            الخدمة المطلوبة <span className="text-destructive">*</span>
          </Label>
          <Select
            dir="rtl"
            value={form.service}
            onValueChange={(value) => update("service", value)}
          >
            <SelectTrigger
              id="request-service"
              aria-labelledby="request-service-label"
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "request-service-error" : undefined}
              className="h-11"
            >
              <SelectValue placeholder="اختر الخدمة" />
            </SelectTrigger>
            <SelectContent>
              {requestServiceOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.service && (
            <p id="request-service-error" role="alert" className="mt-2 text-sm text-destructive">
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="request-district" className="mb-2 block font-bold">
            الحي أو الموقع{" "}
            <span className="text-sm font-normal text-muted-foreground">(اختياري)</span>
          </Label>
          <Input
            id="request-district"
            name="district"
            value={form.district}
            onChange={(event) => update("district", event.target.value)}
            placeholder="مثال: شمال الرياض — حي الياسمين"
            aria-invalid={Boolean(errors.district)}
            aria-describedby={errors.district ? "request-district-error" : undefined}
            className="h-11"
          />
          {errors.district && (
            <p id="request-district-error" role="alert" className="mt-2 text-sm text-destructive">
              {errors.district}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="request-details" className="mb-2 block font-bold">
            تفاصيل الطلب{" "}
            <span className="text-sm font-normal text-muted-foreground">(اختياري)</span>
          </Label>
          <Textarea
            id="request-details"
            name="details"
            rows={4}
            value={form.details}
            onChange={(event) => update("details", event.target.value)}
            placeholder="اذكر المقاسات التقريبية أو نوع المظلة أو أي ملاحظات عن الموقع."
            aria-invalid={Boolean(errors.details)}
            aria-describedby={errors.details ? "request-details-error" : undefined}
          />
          {errors.details && (
            <p id="request-details-error" role="alert" className="mt-2 text-sm text-destructive">
              {errors.details}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button type="submit" size="lg">
            <Send aria-hidden="true" />
            إرسال الطلب عبر واتساب
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={`tel:${site.phone}`}>
              <Phone aria-hidden="true" />
              اتصل بنا
            </a>
          </Button>
        </div>

        {sentUrl && (
          <div
            role="status"
            className="rounded-sm border border-success/40 bg-success/10 p-4 text-sm leading-7"
          >
            <p className="flex items-center gap-2 font-bold text-success">
              <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
              جهّزنا رسالة طلبك.
            </p>
            <p className="mt-2 text-muted-foreground">
              إذا لم يُفتح واتساب تلقائياً، اضغط الزر التالي لإرسال الطلب. لا يُحفظ طلبك في الموقع،
              ويُرسل عبر واتساب فقط.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Button asChild>
                <a href={sentUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" />
                  فتح واتساب وإرسال الطلب
                </a>
              </Button>
              <Button type="button" variant="ghost" onClick={reset}>
                طلب جديد
              </Button>
            </div>
          </div>
        )}
      </form>
    </main>
  );
}
