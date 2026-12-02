import { EASE_OUT, onFrame, reducedMotion } from './motion.js';

/** Sticky header surface after scrolling, and the animated mobile menu. */
export function initHeader(): void {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  if (!header || !toggle || !nav) return;

  const setSurface = (): void => {
    header.classList.toggle('scrolled', scrollY > 8);
  };
  addEventListener('scroll', onFrame(setSurface), { passive: true });
  setSurface();

  const links = [...nav.querySelectorAll<HTMLElement>('a')];
  const isOpen = (): boolean => nav.classList.contains('open');

  const open = (): void => {
    nav.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.textContent = 'Close';
    if (reducedMotion()) return;
    nav.animate(
      [
        { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        { opacity: 1, clipPath: 'inset(0 0 0 0)' },
      ],
      { duration: 380, easing: EASE_OUT },
    );
    links.forEach((a, i) =>
      a.animate(
        [
          { opacity: 0, transform: 'translateY(-8px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 400, delay: 60 + i * 40, easing: EASE_OUT, fill: 'backwards' },
      ),
    );
  };

  const close = async (): Promise<void> => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Menu';
    if (!reducedMotion()) {
      await nav.animate(
        [
          { opacity: 1, clipPath: 'inset(0 0 0 0)' },
          { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        ],
        { duration: 220, easing: 'ease-in' },
      ).finished;
    }
    nav.classList.remove('open');
  };

  toggle.addEventListener('click', () => (isOpen() ? void close() : open()));
  nav.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a') && isOpen()) void close();
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      void close();
      toggle.focus();
    }
  });
}
