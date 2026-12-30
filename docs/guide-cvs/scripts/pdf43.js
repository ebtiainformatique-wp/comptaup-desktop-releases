const { chromium } = require("playwright");
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto("file://" + __dirname + "/guide43.html"); await p.waitForTimeout(1500);
  const foot = `<div style="font-size:8px;width:100%;padding:0 13mm;color:#667;display:flex;justify-content:space-between;font-family:Arial"><span>Guide d'utilisation ComptaUp — CVS</span><span>Page <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
  await p.pdf({ path: __dirname + "/Guide-ComptaUp-CVS-detaille-43p.pdf", format: "A4", printBackground: true, displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: foot, margin: { top: "14mm", bottom: "16mm", left: "13mm", right: "13mm" } });
  await b.close(); })();
