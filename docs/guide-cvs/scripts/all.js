const { chromium } = require("playwright");
const D = __dirname + "/g/";
(async () => {
  const tok = require("fs").readFileSync(__dirname + "/tok.txt", "utf8");
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5 });
  await p.addInitScript(() => {
    localStorage.setItem("onboarding-celebrated-e90bd7c4-164c-4228-96dd-927ecaa4f51b", "1");
    const st = document.createElement("style"); st.textContent = "nextjs-portal{display:none!important}";
    document.addEventListener("DOMContentLoaded", () => document.head.appendChild(st));
  });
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

  // CONNEXION
  await p.goto("http://localhost:3000/login"); await p.waitForTimeout(3000);
  await step("c1", () => shot("c1", p.locator("form").first(), { noMark: true }));
  await step("c2", async () => { await p.getByLabel("Email ou téléphone").fill("+237 690 00 00 01"); await shot("c2", p.getByLabel("Email ou téléphone")); });
  await step("c3", async () => { await p.getByLabel("Mot de passe").fill("motdepasse"); await shot("c3", p.getByLabel("Mot de passe")); });
  await step("c4", () => shot("c4", p.getByRole("button", { name: "Se connecter" })));
  await p.evaluate((t) => { localStorage.setItem("compta-up:accessToken", t); localStorage.setItem("compta-up:refreshToken", "x"); }, tok);
  await p.goto("http://localhost:3000/dashboard"); await p.waitForTimeout(7000);
  await step("c5", () => shot("c5", null));

  // VENTE
  await step("v1", () => shot("v1", p.getByRole("link", { name: "Ventes et clients" })));
  await p.goto("http://localhost:3000/sales"); await p.waitForTimeout(6000);
  await step("v2", () => shot("v2", p.getByText("Nouvelle vente", { exact: true })));
  await p.goto("http://localhost:3000/sales/new"); await p.waitForTimeout(6000);
  await step("v3", async () => { await p.getByLabel("Client (optionnel)").fill("Ngo"); await p.waitForTimeout(1500); await shot("v3", p.getByLabel("Client (optionnel)")); });
  await step("v3b", async () => { await p.getByText("Mme Ngo Marie").first().click(); await p.waitForTimeout(800); });
  await step("v4", async () => { const s = p.getByPlaceholder("Rechercher un produit, un service ou son code..."); await s.fill("Oxyt"); await p.waitForTimeout(1500); await shot("v4", s); });
  await step("v4b", async () => { await p.getByText("Oxytétracycline 10 % flacon").first().click(); await p.waitForTimeout(800); });
  const qty = p.locator("main tbody input[type=number], main input[inputmode=decimal], main input[type=number]").first();
  await step("v5", async () => { await qty.fill("2"); await p.keyboard.press("Tab"); await p.waitForTimeout(600); await shot("v5", qty); });
  await step("v6", async () => { await p.getByRole("button", { name: "Paiement partiel" }).click(); await p.waitForTimeout(500); await shot("v6", p.getByRole("button", { name: "Paiement partiel" })); });
  await step("v7", async () => { await shot("v7", p.getByRole("button", { name: "Especes" })); });
  await step("v8", async () => { const a = p.getByLabel("Avance versee"); await a.fill("5000"); await shot("v8", a); });
  await step("v9", async () => { const d = p.getByLabel("Date d'echeance"); await d.fill("2027-01-15"); await shot("v9", d); });
  await step("v10", () => shot("v10", p.getByRole("button", { name: "Valider la vente" })));
  await step("v11", async () => { await p.getByRole("button", { name: "Valider la vente" }).click(); await p.waitForTimeout(5000); await shot("v11", null); });

  // ACHAT
  await p.goto("http://localhost:3000/purchases"); await p.waitForTimeout(6000);
  await step("a1", () => shot("a1", p.getByText("Nouvel achat", { exact: true })));
  await p.goto("http://localhost:3000/purchases/new"); await p.waitForTimeout(6000);
  await step("a2", async () => { const sel = p.locator("main select").first(); const opt = await sel.evaluate((s) => { const o = [...s.options].find(o => /marchand/i.test(o.text)) || s.options[1]; return o.value; }); await sel.selectOption(opt); await shot("a2", sel); });
  await step("a3", async () => { const f = p.getByLabel("Fournisseur (optionnel)"); await f.fill("Grossiste"); await p.waitForTimeout(1500); await shot("a3", f); await p.getByText("Grossiste Vétérinaire (exemple)").first().click(); await p.waitForTimeout(600); });
  await step("a4", async () => { const art = p.getByPlaceholder("Nom de l'article ou son code (produit du stock ou non)..."); await art.fill("Vaccin"); await p.waitForTimeout(1500); await shot("a4", art); await p.getByText("Vaccin Newcastle 1000 doses").first().click(); await p.waitForTimeout(600); });
  const nums = p.locator("main input[type=number]");
  await step("a5", async () => { await nums.nth(0).fill("10"); await nums.nth(1).fill("4000"); await p.keyboard.press("Tab"); await p.waitForTimeout(500); await mark(nums.nth(0)); await shot("a5", nums.nth(1)); });
  await step("a6", async () => { await p.getByRole("button", { name: "Paiement partiel" }).click(); await p.waitForTimeout(400); await shot("a6", p.getByRole("button", { name: "Paiement partiel" })); });
  await step("a7", async () => { await p.getByRole("button", { name: "Especes" }).click(); const a = p.getByLabel("Avance versee"); await a.fill("20000"); const d = p.getByLabel("Date d'echeance"); await d.fill("2027-01-30"); await mark(a); await shot("a7", d); });
  await step("a8", async () => { const desc = p.getByPlaceholder("Precision libre..."); await desc.fill("Facture n° F-2026-118"); await shot("a8", desc); });
  await step("a9", () => shot("a9", p.getByRole("button", { name: "Valider l'achat" })));
  await step("a10", async () => { await p.getByRole("button", { name: "Valider l'achat" }).click(); await p.waitForTimeout(5000); await shot("a10", null); });

  // ENCAISSEMENT
  await p.goto("http://localhost:3000/receivables"); await p.waitForTimeout(7000);
  await step("e1", () => shot("e1", p.getByRole("link", { name: "Creances" })));
  await step("e2", () => shot("e2", p.getByRole("button", { name: "Enregistrer un paiement" })));
  await step("e3", async () => { await p.getByRole("button", { name: "Enregistrer un paiement" }).first().click(); await p.waitForTimeout(1500); const m = p.getByLabel("Montant a payer"); await m.fill("2000"); await shot("e3", m); });
  // await step("einfo", async () => console.log(await p.evaluate(() => [...document.querySelectorAll("[role=dialog] button, [role=dialog] select, [role=dialog] input")].map(i => `${i.tagName}|${i.getAttribute("aria-label")||""}|${(i.innerText||i.value||"").slice(0,30)}`).join(" ; "))));
  await step("e4", async () => { const sel = p.getByLabel("Mode de paiement"); await shot("e4", sel); });
  await step("e5", async () => { const r = p.getByLabel("Reference (optionnel)"); await shot("e5", r); });
  await step("e6", () => shot("e6", p.getByRole("button", { name: "Enregistrer", exact: true })));
  await step("e7", async () => { await p.getByRole("button", { name: "Enregistrer", exact: true }).click(); await p.waitForTimeout(4000); await shot("e7", null); });
  await b.close();
})();
