const { chromium } = require("playwright");
const D = __dirname + "/g/";
const K = require("./mm.json");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5 });
  await p.addInitScript((cid) => {
    try { localStorage.setItem("onboarding-celebrated-" + cid, "1"); } catch (e) {}
    const st = document.createElement("style"); st.textContent = "nextjs-portal{display:none!important}";
    document.addEventListener("DOMContentLoaded", () => document.head.appendChild(st));
  }, K.cid);
  const box = async (loc) => { await loc.first().scrollIntoViewIfNeeded(); await p.waitForTimeout(200); return loc.first().boundingBox(); };
  const mark = async (loc) => { const r = await box(loc); await p.evaluate((r) => { const d = document.createElement("div"); d.className = "mk"; Object.assign(d.style, { position: "fixed", left: r.x - 7 + "px", top: r.y - 7 + "px", width: r.width + 14 + "px", height: r.height + 14 + "px", border: "4px solid #e11d48", borderRadius: "8px", zIndex: 2147483647, pointerEvents: "none" }); document.body.appendChild(d); }, r); return r; };
  const shot = async (name, loc, opt = {}) => {
    let clip;
    if (loc) {
      const r = opt.noMark ? await box(loc) : await mark(loc);
      const W = Math.min(1280, Math.max(920, r.width + 80)), H = Math.round(W * 0.625), cx = r.x + r.width / 2, cy = r.y + r.height / 2;
      clip = { x: Math.max(0, Math.min(1280 - W, cx - W / 2)), y: Math.max(0, Math.min(800 - H, cy - H / 2)), width: W, height: H };
    }
    await p.waitForTimeout(300);
    await p.screenshot({ path: D + name + ".png", clip });
    await p.evaluate(() => document.querySelectorAll(".mk").forEach((e) => e.remove()));
    console.log("ok", name);
  };
  const step = async (name, fn) => { try { await fn(); } catch (e) { console.log("ERR", name, e.message.split("\n")[0]); } };
  const login = async (t) => { await p.goto("http://localhost:3000/login"); await p.waitForTimeout(1500); await p.evaluate((t) => { localStorage.setItem("compta-up:accessToken", t); localStorage.setItem("compta-up:refreshToken", "x"); }, t); };
  await login(K.owner);
  await p.goto("http://localhost:3000/sales/new"); await p.waitForTimeout(7000);
  await step("m1", async () => { await p.getByLabel("Client (optionnel)").fill("Kamga"); await p.waitForTimeout(1500); await p.getByText("Ferme Kamga").first().click(); await p.waitForTimeout(500); const s = p.getByPlaceholder("Rechercher un produit, un service ou son code..."); await s.fill("Vaccin"); await p.waitForTimeout(1500); await p.getByText("Vaccin Newcastle 1000 doses").first().click(); await p.waitForTimeout(800); await shot("m1", p.getByText("Total :").first()); });
  await step("m2", async () => { await p.getByRole("button", { name: "Paiement total" }).click(); await shot("m2", p.getByRole("button", { name: "Paiement total" })); });
  await step("m3", async () => { await p.getByRole("button", { name: "Mobile Money" }).click(); await p.waitForTimeout(800); await shot("m3", p.getByRole("button", { name: "Mobile Money" })); });
  await step("m4", async () => { const sel = p.locator("main select").filter({ hasText: "Choisir un compte..." }); await sel.selectOption({ label: "Orange Money CVS" }); await p.waitForTimeout(500); await shot("m4", sel); });
  await step("m5", () => shot("m5", p.getByRole("button", { name: "Valider la vente" })));
  await step("m6", async () => { await p.getByRole("button", { name: "Valider la vente" }).click(); await p.waitForTimeout(5000); await shot("m6", p.getByText("VENTE ENREGISTREE", { exact: false }).locator("xpath=.."), { noMark: true }); });
  await p.goto("http://localhost:3000/dashboard"); await p.waitForTimeout(6000);
  await step("m7", () => shot("m7", p.getByRole("link", { name: "Tresorerie" }).first()));
  await p.goto("http://localhost:3000/treasury"); await p.waitForTimeout(6000);
  await step("m8", () => shot("m8", p.getByRole("button", { name: "Mobile Money", exact: true }).or(p.getByRole("tab", { name: "Mobile Money" })).first()));
  await step("m9", async () => { await p.getByRole("button", { name: "Mobile Money", exact: true }).or(p.getByRole("tab", { name: "Mobile Money" })).first().click(); await p.waitForTimeout(4000); await shot("m9", p.getByText("Orange Money CVS").first()); });
  await p.screenshot({ path: D + "mdebug.png", fullPage: true });
  await b.close();
})();
