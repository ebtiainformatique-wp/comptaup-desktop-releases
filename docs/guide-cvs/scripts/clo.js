const { chromium } = require("playwright");
const D = __dirname + "/g/";
const K = require("./clo.json");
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
  await login(K.awa);
  await p.goto("http://localhost:3000/dashboard"); await p.waitForTimeout(6000);
  await step("k1", () => shot("k1", p.getByRole("link", { name: "Tresorerie" }).first()));
  await p.goto("http://localhost:3000/bilan-du-jour"); await p.waitForTimeout(7000);
  await step("k2", () => shot("k2", p.getByRole("link", { name: "Bilan du jour" })));
  await step("k3", () => shot("k3", p.getByText("Mouvement especes du jour", { exact: false }).locator("xpath=..")));
  const inputs = p.locator("main input:not([type=date])");
  await step("k4", async () => { await inputs.nth(0).fill("5000"); await p.waitForTimeout(500); await shot("k4", inputs.nth(0)); });
  await step("k5", async () => { await shot("k5", p.getByText("Montant attendu", { exact: false })); });
  await step("k6", async () => { await inputs.nth(1).fill("22500"); await p.waitForTimeout(500); await shot("k6", inputs.nth(1)); });
  await step("k7", () => shot("k7", p.getByRole("button", { name: "Declarer ma cloture" })));
  await step("k8", async () => { await p.getByRole("button", { name: "Declarer ma cloture" }).click(); await p.waitForTimeout(3000); await shot("k8", p.getByText("Cloture de caisse", { exact: true }).locator("xpath=.."), { noMark: true }); });
  // proprietaire
  await login(K.owner);
  await p.goto("http://localhost:3000/dashboard"); await p.waitForTimeout(8000);
  await step("k9", () => shot("k9", p.getByText("Validation des caisses du jour").locator("xpath=..")));
  await step("kdbg", async () => console.log(await p.evaluate(() => [...document.querySelectorAll("main button, main input")].map(i => `${i.tagName}|${i.getAttribute("aria-label")||""}|${i.value||""}|${(i.innerText||"").slice(0,30)}`).join(" ; "))));
  await step("k10", () => shot("k10", p.getByRole("button", { name: "Valider", exact: true })));
  await step("k11", async () => { await p.getByRole("button", { name: "Valider", exact: true }).click(); await p.waitForTimeout(3000); await shot("k11", p.getByText("Validation des caisses du jour").locator("xpath=.."), { noMark: true }); });
  await b.close();
})();
