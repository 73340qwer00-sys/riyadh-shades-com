import { beforeEach, describe, expect, it, vi } from "vitest";

async function setup(country: string, host = location.hostname) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok: true, text: async () => `h=${host}\nloc=${country}\n` }),
  );
  return import("@/lib/google-ads");
}

beforeEach(() => {
  vi.resetModules();
  vi.unstubAllGlobals();
  localStorage.clear();
  document.querySelectorAll("script[data-google-ads]").forEach((script) => script.remove());
  window.dataLayer = [];
  window.gtag = vi.fn();
  Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: false });
});

describe("Google Ads base tag permissions", () => {
  it("loads the verified campaign account once for a Saudi visitor", async () => {
    const ads = await setup("SA");
    expect(ads.GOOGLE_ADS_ID).toBe("AW-18596019489");
    expect(await ads.loadGoogleAds()).toBe(true);
    expect(await ads.loadGoogleAds()).toBe(true);
    expect(document.querySelectorAll("script[data-google-ads]")).toHaveLength(1);
    expect(window.gtag).toHaveBeenCalledWith("config", "AW-18596019489", {
      allow_ad_personalization_signals: false,
    });
  });
  it("sends nothing for an unanswered consent-region visitor", async () => {
    const ads = await setup("DE");
    expect(await ads.loadGoogleAds()).toBe(false);
    expect(document.querySelector("script[data-google-ads]")).toBeNull();
    expect(window.gtag).not.toHaveBeenCalled();
  });
  it("blocks an unresolved location rather than trusting a proxy", async () => {
    const ads = await setup("SA", "another.example");
    expect(await ads.loadGoogleAds()).toBe(false);
  });
  it("blocks a saved refusal even outside consent regions", async () => {
    localStorage.setItem(
      "cookie_consent_advertising",
      JSON.stringify({ choice: "denied", at: Date.now() }),
    );
    const ads = await setup("SA");
    expect(await ads.loadGoogleAds()).toBe(false);
  });
  it("honors Global Privacy Control over a saved acceptance", async () => {
    localStorage.setItem(
      "cookie_consent_advertising",
      JSON.stringify({ choice: "granted", at: Date.now() }),
    );
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    const ads = await setup("SA");
    expect(await ads.loadGoogleAds()).toBe(false);
  });
  it("disables measurement before withdrawal updates and preserves analytics choices", async () => {
    const ads = await setup("SA");
    await ads.loadGoogleAds();
    localStorage.setItem("cookie_consent_analytics", "unchanged");
    window.gtag = vi.fn(() => {
      expect((window as unknown as Record<string, unknown>)["ga-disable-AW-18596019489"]).toBe(
        true,
      );
    });
    ads.refuseAdvertising();
    expect(await ads.loadGoogleAds()).toBe(false);
    expect(JSON.parse(localStorage.getItem("cookie_consent_advertising") ?? "{}").choice).toBe(
      "denied",
    );
    expect(localStorage.getItem("cookie_consent_analytics")).toBe("unchanged");
  });
});
