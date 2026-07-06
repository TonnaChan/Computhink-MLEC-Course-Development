const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(`file://${process.cwd()}/Day2.html`);

  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
  page.on('pageerror', err => console.log('BROWSER ERROR:', err.message));

  page.on('dialog', dialog => {
    console.log('DIALOG:', dialog.message());
    dialog.dismiss();
  });

  await page.click('#copyButton1');

  await new Promise(r => setTimeout(r, 1000));

  await browser.close();
})();
