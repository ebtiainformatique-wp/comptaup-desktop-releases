const { chromium } = require("playwright");
const D = __dirname + "/g/";
const K = require("./inv.json");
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
  const dump = async (t) => console.log(t, await p.evaluate(() => [...document.querySelectorAll("main input, main button, main select, main a")].map(i => `${i.tagName}|${i.getAttribute("aria-label")||""}|${i.value||""}|${(i.innerText||"").slice(0,30)}`).join(" ; ")));
  await login(K.mag);
  await p.goto("http://localhost:3000/dashboard"); await p.waitForTimeout(6000);
  await step("i1", () => shot("i1", p.getByRole("link", { name: "Achats et stock" }).first()));
  await p.goto("http://localhost:3000/inventory"); await p.waitForTimeout(6000);
  await step("i2", () => shot("i2", p.getByRole("link", { name: "Stock", exact: true }).first()));
  await step("i3", () => shot("i3", p.getByRole("button", { name: "Faire un inventaire" })));
  await p.goto("http://localhost:3000/inventaires"); await p.waitForTimeout(6000);
  await step("i4", () => shot("i4", p.getByRole("button", { name: "Faire un inventaire" })));
  await step("i5", async () => { await p.getByRole("button", { name: "Faire un inventaire" }).click(); await p.waitForTimeout(1500); await dump("FORM"); await p.getByLabel("Nom (optionnel)").fill("Pharmacie decembre"); await shot("i5", p.getByLabel("Nom (optionnel)")); });
  await step("i6", async () => { const sel = p.locator("main select"); const n = await sel.count(); for (let i = 0; i < n; i++) { const opts = await sel.nth(i).evaluate((s) => [...s.options].map(o => o.text)); console.log("SEL", i, opts.join("|")); if (opts.includes("Agence principale")) { await sel.nth(i).selectOption({ label: "Agence principale" }); await shot("i6", sel.nth(i)); } } });
  await step("i7", async () => { const sel = p.locator("main select").last(); await shot("i7", sel); });
  await step("i8", async () => { await shot("i8", p.getByRole("button", { name: "Ouvrir le comptage" })); await p.getByRole("button", { name: "Ouvrir le comptage" }).click(); await p.waitForTimeout(6000); await dump("DETAIL"); });
  await step("i9", () => shot("i9", p.getByText("Articles comptes").locator("xpath=../.."), { noMark: true }));
  await step("i10", async () => { const q = p.getByLabel("Quantite comptee - Oxytétracycline 10 % flacon"); await q.fill("38"); await p.getByLabel("Quantite comptee - Vaccin Newcastle 1000 doses").fill("20"); await p.getByLabel("Quantite comptee - Vermifuge Albendazole").fill("15"); await p.waitForTimeout(800); await shot("i10", q); });
  await step("i11", async () => { const t = p.locator("table").first(); await shot("i11", t); });
  await step("i12", async () => { const bt = p.getByRole("button", { name: /^Enregistrer/ }); await shot("i12", bt); await bt.click(); await p.waitForTimeout(2500); });
  await step("i13", async () => { const bt = p.getByRole("button", { name: "Envoyer au proprietaire" }); await shot("i13", bt); await bt.click(); await p.waitForTimeout(3000); await shot("i14", p.getByText("En attente de la validation du proprietaire.", { exact: false })); });
  const url = p.url();
  await login(K.owner);
  await p.goto("http://localhost:3000/inventaires"); await p.waitForTimeout(6000);
  await dump("OWNLIST");
  await step("i15", () => shot("i15", p.locator("main a[href^='/inventaires/']").first()));
  await p.goto(url); await p.waitForTimeout(6000);
  await dump("OWNDET");
  await step("i16", () => shot("i16", p.getByText("Articles avec ecart").locator("xpath=../.."), { noMark: true }));
  await step("i17", async () => { const bt = p.getByRole("button", { name: "Valider et corriger le stock" }); await shot("i17", bt); p.once("dialog", (d) => d.accept()); await bt.click(); await p.waitForTimeout(4000); await shot("i18", p.locator("main").first(), { noMark: true }); });
  await p.goto("http://localhost:3000/inventory"); await p.waitForTimeout(6000);
  await step("i19", () => shot("i19", p.getByRole("link", { name: "Oxytétracycline 10 % flacon" }).locator("xpath=ancestor::tr[1]")));
  await b.close();
})();
