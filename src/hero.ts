import { clamp, onFrame, prepare, rise, splitWords } from './motion.js';

/**
 * The page's one orchestrated moment: the headline slides up word by word,
 * then the copy, the buttons and the product frame follow, and the frame's
 * address bar types itself out.
 */
export function playHeroIntro(): void {
  const hero = document.querySelector<HTMLElement>('.hero');
  const title = hero?.querySelector<HTMLElement>('h1');
  if (!hero || !title) return;

  const words = splitWords(title, true);
  const step = 70;
  const afterTitle = 120 + words.length * step;

  const sequence: Animation[] = [
    prepare(hero, [{ opacity: 0 }, { opacity: 0.55 }], {
      pseudoElement: '::before',
      duration: 1800,
      easing: 'ease-out',
    }),
    ...words.map((word, i) =>
      prepare(word, [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], {
        duration: 1000,
        delay: 120 + i * step,
      }),
    ),
  ];

  const intro = [...hero.querySelectorAll<HTMLElement>('[data-intro]')];
  intro.forEach((el, i) => {
    const isStage = el.classList.contains('stage');
    sequence.push(
      prepare(el, isStage ? rise(64) : rise(16, 8), {
        duration: isStage ? 1500 : 1000,
        delay: afterTitle + i * 110,
      }),
    );
  });

  const stage = hero.querySelector<HTMLElement>('.stage');
  if (stage) {
    sequence.push(
      prepare(
        stage,
        [
          { opacity: 0, transform: 'scale(.7)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { pseudoElement: '::before', duration: 2000, delay: afterTitle + 300 },
      ),
    );
  }

  sequence.forEach((a) => a.play());

  const url = hero.querySelector<HTMLElement>('.chrome .url');
  if (url) typeOut(url, afterTitle + 1000);
}

/** Types an element's text one character at a time after `delay` ms. */
function typeOut(el: HTMLElement, delay: number): void {
  const text = el.textContent ?? '';
  el.textContent = '';
  let i = 0;
  const next = (): void => {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(next, 45 + Math.random() * 40);
  };
  setTimeout(next, delay);
}

/** Tilts the product frame back and flattens it as it scrolls into view. */
export function tiltFrameOnScroll(): void {
  const frame = document.getElementById('frame');
  if (!frame) return;
  const update = (): void => {
    const top = frame.getBoundingClientRect().top;
    const p = clamp(1 - (top - innerHeight * 0.25) / (innerHeight * 0.6));
    frame.style.setProperty('--tilt', `${(14 * (1 - p)).toFixed(2)}deg`);
    frame.style.setProperty('--zoom', (0.94 + 0.06 * p).toFixed(3));
  };
  const queued = onFrame(update);
  addEventListener('scroll', queued, { passive: true });
  addEventListener('resize', queued);
  update();
}

