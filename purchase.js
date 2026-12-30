(() => {
  const expected = {
    pro: { priceUsd: 15, label: "Buy Pro · US$15" },
    team: { priceUsd: 50, label: "Buy Team Local · US$50" }
  };
  const settings = window.REVSTAGE_PURCHASES || {};
  const status = document.getElementById("purchase-status");
  let available = 0;
  let portalDestination;
  try {
    if (settings.portal?.verified === true) portalDestination = new URL(settings.portal.url);
  } catch {
    portalDestination = null;
  }
  const portalVerified = portalDestination?.protocol === "https:" && portalDestination.hostname === "polar.sh" && !portalDestination.port && !portalDestination.username && !portalDestination.password && !portalDestination.search && !portalDestination.hash && portalDestination.pathname === "/claimforge/portal";

  document.querySelectorAll("[data-purchase-plan]").forEach((button) => {
    const plan = button.dataset.purchasePlan;
    const terms = expected[plan];
    const setting = settings[plan];
    if (!portalVerified || !terms || Number(button.dataset.priceUsd) !== terms.priceUsd || !setting || setting.verified !== true || setting.priceUsd !== terms.priceUsd || setting.purchaseType !== "one_time" || setting.delivery !== "polar_customer_portal") return;

    let checkout;
    try {
      checkout = new URL(setting.checkoutUrl);
    } catch {
      return;
    }
    if (checkout.protocol !== "https:" || checkout.hostname !== "buy.polar.sh" || checkout.port || checkout.username || checkout.password || checkout.search || checkout.hash || !/^\/[^/]+\/?$/.test(checkout.pathname)) return;

    button.disabled = false;
    button.textContent = terms.label;
    button.addEventListener("click", () => window.location.assign(checkout.href));
    available += 1;
  });

  if (status && available) status.textContent = "After purchase, find your installer in the Polar Customer Portal.";

  const portalLink = document.getElementById("polar-portal-link");
  if (!portalLink || !portalVerified) return;
  portalLink.href = portalDestination.href;
  portalLink.removeAttribute("aria-disabled");
})();
