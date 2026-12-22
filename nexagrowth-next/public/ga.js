/* Google Analytics with Consent Mode. Used by the site and by the standalone tool pages. */
(function () {
  // A tool shown inside a site page is already counted by that page.
  if (window.top !== window.self) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };

  var choice = null;
  try { choice = localStorage.getItem("ng-cookie-consent"); } catch { /* storage blocked */ }
  var all = function (v) {
    return { analytics_storage: v, ad_storage: v, ad_user_data: v, ad_personalization: v };
  };

  // No choice yet: visitors in the EEA, UK and Switzerland start with cookies off.
  var strict = all("denied");
  strict.region = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH"];
  window.gtag("consent", "default", all("granted"));
  window.gtag("consent", "default", strict);
  if (choice === "accepted") window.gtag("consent", "update", all("granted"));
  if (choice === "rejected") window.gtag("consent", "update", all("denied"));

  window.gtag("js", new Date());
  window.gtag("config", "G-FVCXYCKEVN", { allow_google_signals: false });
})();
