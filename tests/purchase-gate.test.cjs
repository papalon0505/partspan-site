const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");

const source = readFileSync(new URL("../purchase.js", `file://${__dirname}/`), "utf8");

function run(config) {
  const buttons = [
    { dataset: { purchasePlan: "pro", priceUsd: "15" }, disabled: true, textContent: "Pro · US$15 · Coming soon", handlers: [], addEventListener(type, callback) { this.handlers.push([type, callback]); } },
    { dataset: { purchasePlan: "team", priceUsd: "50" }, disabled: true, textContent: "Team Local · US$50 · Coming soon", handlers: [], addEventListener(type, callback) { this.handlers.push([type, callback]); } }
  ];
  const status = { textContent: "Checkout unavailable" };
  const portalLink = { href: "", attributes: { "aria-disabled": "true" }, removeAttribute(name) { delete this.attributes[name]; } };
  const assigned = [];
  vm.runInNewContext(source, {
    URL,
    window: { REVSTAGE_PURCHASES: config, location: { assign: (url) => assigned.push(url) } },
    document: {
      querySelectorAll: () => buttons,
      getElementById: (id) => id === "purchase-status" ? status : id === "polar-portal-link" ? portalLink : null
    }
  });
  return { buttons, status, portalLink, assigned };
}

test("unconfigured checkout and portal links stay disabled", () => {
  const result = run({});
  assert.equal(result.buttons.every((button) => button.disabled), true);
  assert.equal(result.assigned.length, 0);
  assert.equal(result.portalLink.attributes["aria-disabled"], "true");
});

test("verified one-time Polar links enable only their matching paid plans", () => {
  const result = run({
    pro: { verified: true, priceUsd: 15, purchaseType: "one_time", delivery: "polar_customer_portal", checkoutUrl: "https://buy.polar.sh/polar_cl_pro" },
    team: { verified: true, priceUsd: 50, purchaseType: "one_time", delivery: "polar_customer_portal", checkoutUrl: "https://buy.polar.sh/polar_cl_team" },
    portal: { verified: true, url: "https://polar.sh/claimforge/portal" }
  });
  assert.equal(result.buttons.every((button) => !button.disabled), true);
  assert.deepEqual(result.buttons.map((button) => button.textContent), ["Buy Pro · US$15", "Buy Team Local · US$50"]);
  result.buttons[0].handlers[0][1]();
  assert.deepEqual(result.assigned, ["https://buy.polar.sh/polar_cl_pro"]);
  assert.equal(result.portalLink.href, "https://polar.sh/claimforge/portal");
  assert.equal(result.portalLink.attributes["aria-disabled"], undefined);
});

test("query parameters, other hosts, and mismatched purchase terms fail closed", () => {
  const result = run({
    pro: { verified: true, priceUsd: 15, purchaseType: "one_time", delivery: "polar_customer_portal", checkoutUrl: "https://buy.polar.sh/polar_cl_pro?download=1" },
    team: { verified: true, priceUsd: 15, purchaseType: "one_time", delivery: "polar_customer_portal", checkoutUrl: "https://example.com/team" },
    portal: { verified: true, url: "https://polar.sh/claimforge/portal?unlock=1" }
  });
  assert.equal(result.buttons.every((button) => button.disabled), true);
  assert.equal(result.assigned.length, 0);
  assert.equal(result.portalLink.attributes["aria-disabled"], "true");
});

test("checkout requires the exact authenticated Polar portal delivery route", () => {
  const result = run({
    pro: { verified: true, priceUsd: 15, purchaseType: "one_time", delivery: "polar_customer_portal", checkoutUrl: "https://buy.polar.sh/polar_cl_pro" },
    team: { verified: true, priceUsd: 50, purchaseType: "one_time", delivery: "polar_customer_portal", checkoutUrl: "https://buy.polar.sh/polar_cl_team" }
  });
  assert.equal(result.buttons.every((button) => button.disabled), true);
});

test("checkout links reject credentials and more than one path segment", () => {
  const result = run({
    pro: { verified: true, priceUsd: 15, purchaseType: "one_time", delivery: "polar_customer_portal", checkoutUrl: "https://user:pass@buy.polar.sh/polar_cl_pro" },
    team: { verified: true, priceUsd: 50, purchaseType: "one_time", delivery: "polar_customer_portal", checkoutUrl: "https://buy.polar.sh/group/team" },
    portal: { verified: true, url: "https://polar.sh/claimforge/portal" }
  });
  assert.equal(result.buttons.every((button) => button.disabled), true);
  assert.equal(result.assigned.length, 0);
});
