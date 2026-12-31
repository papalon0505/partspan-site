const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { mkdtempSync, readFileSync, readdirSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

const root = join(__dirname, "..");
const script = join(root, "scripts/build-public-site.sh");
const pro = "https://buy.polar.sh/polar_cl_pro_test";
const team = "https://buy.polar.sh/polar_cl_team_test";

function build({ proUrl = "", teamUrl = "", requireCheckout = false } = {}) {
  const temporary = mkdtempSync(join(tmpdir(), "revstage-pages-test-"));
  const destination = join(temporary, "site");
  const result = spawnSync("bash", [script, destination, ...(requireCheckout ? ["--require-checkout"] : [])], {
    encoding: "utf8",
    env: { ...process.env, REVSTAGE_PRO_CHECKOUT_URL: proUrl, REVSTAGE_TEAM_CHECKOUT_URL: teamUrl }
  });
  return { temporary, destination, result };
}

test("local artifact stays fail-closed when no checkout values are provided", () => {
  const result = build();
  try {
    assert.equal(result.result.status, 0);
    const config = readFileSync(join(result.destination, "purchase-config.js"), "utf8");
    assert.match(config, /verified: false/);
    assert.match(config, /checkoutUrl: null/);
    assert.equal(readdirSync(result.destination).includes("README.md"), false);
    assert.equal(readdirSync(result.destination).includes("tests"), false);
  } finally {
    rmSync(result.temporary, { recursive: true, force: true });
  }
});

test("Pages deployment mode blocks missing or partial checkout configuration", () => {
  for (const options of [{ requireCheckout: true }, { proUrl: pro, requireCheckout: true }]) {
    const result = build(options);
    try {
      assert.notEqual(result.result.status, 0);
    } finally {
      rmSync(result.temporary, { recursive: true, force: true });
    }
  }
});

test("invalid, duplicate, credentialed, or multi-segment checkout links fail closed", () => {
  for (const options of [
    { proUrl: pro, teamUrl: "https://checkout.example/team" },
    { proUrl: pro, teamUrl: pro },
    { proUrl: pro, teamUrl: "https://user:pass@buy.polar.sh/team" },
    { proUrl: pro, teamUrl: "https://buy.polar.sh/group/team" },
    { proUrl: pro, teamUrl: "https://buy.polar.sh/team?discount=1" }
  ]) {
    const result = build({ ...options, requireCheckout: true });
    try {
      assert.notEqual(result.result.status, 0);
    } finally {
      rmSync(result.temporary, { recursive: true, force: true });
    }
  }
});

test("valid distinct checkout links enable only the public artifact config", () => {
  const result = build({ proUrl: pro, teamUrl: team, requireCheckout: true });
  try {
    assert.equal(result.result.status, 0);
    const config = readFileSync(join(result.destination, "purchase-config.js"), "utf8");
    assert.match(config, /verified: true/);
    assert.match(config, /priceUsd: 15/);
    assert.match(config, /priceUsd: 50/);
    assert.ok(config.includes(pro));
    assert.ok(config.includes(team));
    assert.equal(readdirSync(result.destination).includes("README.md"), false);
    assert.equal(readdirSync(result.destination).includes("tests"), false);
  } finally {
    rmSync(result.temporary, { recursive: true, force: true });
  }
});
