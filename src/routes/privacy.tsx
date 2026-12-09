import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";
import { site } from "@/lib/site";
import { onConsentChange, readChoice } from "@/lib/consent";
import { refuseAdvertising } from "@/lib/google-ads";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "/privacy",
      `سياسة الخصوصية | ${site.name}`,
      "سياسة خصوصية موقع مظلات سواتر الرياض: كيف نقيس زيارات إعلانات قوقل، وكيف يوقف زائر الموقع في الرياض تتبع الإعلانات في أي وقت.",
    ),
  component: PrivacyPage,
});

function PrivacyPage() {
  const [refused, setRefused] = useState(false);
  useEffect(() => {
    const refresh = () => setRefused(readChoice("advertising") === "denied");
    refresh();
    return onConsentChange(refresh);
  }, []);
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-black">سياسة الخصوصية</h1>
      <div className="mt-8 space-y-6 leading-loose text-muted-foreground">
        <p>
          يستخدم {site.name} علامة إعلانات قوقل لقياس زيارات الموقع الناتجة عن الإعلانات. قد تستقبل
          Google عنوان الإنترنت، وبيانات المتصفح والجهاز، وعنوان الصفحة والإحالة، ومعرّفات النقرات
          وملفات تعريف الارتباط الخاصة بالإعلانات لتحليل فعالية الحملات وتحسينها. لا نرسل بيانات
          اتصالك للمطابقة المحسّنة، ولا نفعّل تخصيص الإعلانات في هذه العلامة.
        </p>
        <p>
          لا نحمّل علامة الإعلانات في مناطق طلب الموافقة أو عند تعذّر تحديد المنطقة، ولا عند وجود
          إشارة منع التتبع في المتصفح أو رفض محفوظ. خارج تلك المناطق، يُسمح بالقياس المعتاد ما لم
          ترفضه. لا يثبت قياس زيارة الموقع حصول مكالمة أو إرسال رسالة.
        </p>
        <p>
          يمكنك إيقاف تتبع إعلانات قوقل من الزر أدناه. يُحفظ الرفض في هذا المتصفح ويُطبّق فورًا وفي
          علامات التبويب الأخرى؛ يحتفظ الموقع بالرفض حتى بعد مدة إعادة السؤال البالغة 183 يومًا. قد
          يستخدم الاستضافة ملفًا ضروريًا لتشغيل الموقع، وتبقى إحصاءات الزيارات الأساسية لدى Lovable
          منفصلة عن هذا الخيار.
        </p>
        <p>
          تخضع المكالمات ورسائل واتساب للخدمة التي تختارها، ونستخدم المعلومات التي تقدمها للرد على
          طلبك. للاستفسار عن الخصوصية تواصل على{" "}
          <a href={`tel:${site.phone}`} className="text-primary" dir="ltr">
            {site.phone}
          </a>
          .
        </p>
        <a
          href="https://business.safety.google/privacy/"
          target="_blank"
          rel="noopener noreferrer"
          className="block text-primary"
        >
          سياسة استخدام البيانات لدى قوقل
        </a>
        <Button variant="outline" onClick={refuseAdvertising} disabled={refused}>
          {refused ? "تتبع الإعلانات متوقف في هذا المتصفح" : "إيقاف تتبع الإعلانات"}
        </Button>
      </div>
    </main>
  );
}
