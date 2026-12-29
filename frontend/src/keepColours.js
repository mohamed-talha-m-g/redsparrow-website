/* Some browsers repaint light pages when dark mode is on. Most stop when the page asks them to (color-scheme, in
   index.html and styles.css). Samsung Internet carries on, and doesn't tell the page, so it is recognised by name.
   In those browsers the Fill component and keepColours.css put the designed colours back. */

function repaintsPages() {
  const brands = navigator.userAgentData?.brands ?? [];
  if (/SamsungBrowser/i.test(navigator.userAgent) || brands.some((b) => /samsung/i.test(b.brand))) return true;
  // The browser's own page colour should be white here. If it isn't, the browser is repainting.
  const probe = document.createElement('div');
  probe.style.cssText = 'display: none; color-scheme: light; background-color: canvas';
  document.body.append(probe);
  const colour = getComputedStyle(probe).backgroundColor;
  probe.remove();
  return colour !== 'rgb(255, 255, 255)';
}

export const KEEP_COLOURS = repaintsPages();

document.documentElement.classList.toggle('keep-colours', KEEP_COLOURS);
