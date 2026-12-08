import { canTrack, onConsentChange, saveChoices } from "@/lib/consent";

// Verified against customer.conversion_tracking_setting, not the customer ID.
export const GOOGLE_ADS_ID = "AW-18596019489";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function setDisabled(disabled: boolean) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GOOGLE_ADS_ID}`] = disabled;
}

export async function loadGoogleAds(): Promise<boolean> {
  const permitted = await canTrack("advertising");
  setDisabled(!permitted);
  if (!permitted) return false;
  if (document.querySelector("script[data-google-ads]")) return true;
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function (...args: unknown[]) {
      window.dataLayer.push(args);
    };
  window.gtag("set", "developer_id.dZjgwMW", true);
  window.gtag("js", new Date());
  window.gtag("config", GOOGLE_ADS_ID, { allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`;
  script.async = true;
  script.dataset["googleAds"] = "";
  document.head.appendChild(script);
  return true;
}

export function startGoogleAds(): () => void {
  void loadGoogleAds();
  return onConsentChange(() => {
    setDisabled(true);
    void loadGoogleAds();
  });
}

export function refuseAdvertising() {
  // Disable before Consent Mode updates, which can otherwise send cookieless pings.
  setDisabled(true);
  saveChoices({ advertising: "denied" });
  try {
    localStorage.setItem(
      "advertising_notice",
      JSON.stringify({
        at: Date.now(),
        choice: "denied",
        notice: "privacy-2026-11-30",
        recipient: "Google Ads",
        purpose: "advertising measurement",
        method: "privacy-page",
      }),
    );
  } catch {
    /* In-memory refusal still applies when browser storage is unavailable. */
  }
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0]?.trim();
    if (!name?.startsWith("_gcl_")) continue;
    const parts = location.hostname.split(".");
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (let i = 0; i < parts.length - 1; i++) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${parts.slice(i).join(".")}`;
    }
  }
}
