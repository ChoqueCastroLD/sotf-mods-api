/**
 * «Don't have the launcher? Download it» after a click on an install link (`sotfmm://…`). A browser
 * cannot tell whether a protocol handler exists; when one does, Windows asks to open the launcher
 * and the page loses focus. So: if the page still has focus 2 s after the click, the launcher is
 * probably missing and a toast links to `/launcher`. The texts and the link come from the clicked
 * element (`data-launcher-missing`, `data-launcher-missing-cta`, `data-launcher-missing-href`).
 */
const WAIT_MS = 2000;

export function initLauncherMissing(): void {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>(
      'a[href^="sotfmm:"][data-launcher-missing]',
    );
    if (!link) return;
    const { launcherMissing: message, launcherMissingCta: label, launcherMissingHref: href } = link.dataset;
    if (!message || !label || !href) return;
    let left = false;
    const leave = () => {
      left = true;
    };
    window.addEventListener('blur', leave, { once: true });
    document.addEventListener('visibilitychange', leave, { once: true });
    window.setTimeout(() => {
      window.removeEventListener('blur', leave);
      document.removeEventListener('visibilitychange', leave);
      if (left || document.visibilityState !== 'visible' || !document.hasFocus()) return;
      void import('../lib/client/toast.ts').then(({ toast }) =>
        toast.info(message, { action: { label, href }, duration: 10_000 }),
      );
    }, WAIT_MS);
  });
}
