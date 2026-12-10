export const GA4_ID = "G-SL79LGM7E8";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function (...args: unknown[]) {
      window.dataLayer.push(args);
    };
  }
  window.gtag("event", name, params ?? {});
}

function inspectButton(target: Element): Element | null {
  const clickable = target.closest("a,button");
  if (!clickable) return null;
  return (clickable.textContent ?? "").includes("معاينة") ? clickable : null;
}

/** Records phone, WhatsApp and inspection clicks without changing any markup. */
export function startAnalyticsTracking(): () => void {
  const onClick = (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    // An inspection button wins over its own tel or WhatsApp destination.
    const inspect = inspectButton(target);
    if (inspect) {
      trackEvent("inspect_click", { button_text: (inspect.textContent ?? "").trim() });
      return;
    }
    if (target.closest("a[href^='tel:']")) {
      trackEvent("call_click", { link_url: (target.closest("a") as HTMLAnchorElement).href });
      return;
    }
    if (target.closest("a[href*='wa.me']")) {
      trackEvent("whatsapp_click", { link_url: (target.closest("a") as HTMLAnchorElement).href });
    }
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}
