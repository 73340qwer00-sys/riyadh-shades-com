// GA4 gtag.js loader. Runs after consent-defaults.js so Consent Mode is set first.
window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}
window.gtag = window.gtag || gtag;
gtag("js", new Date());
gtag("config", "G-SL79LGM7E8");
(function () {
  if (document.querySelector("script[data-ga4]")) return;
  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=G-SL79LGM7E8";
  script.dataset.ga4 = "";
  document.head.appendChild(script);
})();
