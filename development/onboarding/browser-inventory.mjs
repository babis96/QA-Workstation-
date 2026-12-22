// Read-only DOM inventory; caller supplies an already authorized page.
export async function inventory(page) {
  return page.locator('input, button, a, select, [role="button"]').evaluateAll(nodes => nodes.map(el => {
    const id=el.getAttribute('id');
    const selector=id ? '#'+CSS.escape(id) : null;
    return {selector,tag:el.tagName.toLowerCase(),label:(el.getAttribute('aria-label') || el.textContent || el.getAttribute('placeholder') || '').trim()};
  }).filter(x=>x.selector));
}
