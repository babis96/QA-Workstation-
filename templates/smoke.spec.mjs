// Template smoke spec for Playwright runner (TB-041)
export async function runSmokeFlow(page, baseUrl) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(`pageerror:${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console:${msg.text()}`);
  });

  await page.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
  const title = await page.title();
  return { ok: errors.length === 0 && title.length >= 0, title, errors };
}
