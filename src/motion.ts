/** Shared motion primitives built on the Web Animations API. */

export const EASE_OUT = 'cubic-bezier(.16, 1, .3, 1)';
export const EASE_SPRING = 'cubic-bezier(.34, 1.56, .64, 1)';

const reduceQuery = matchMedia('(prefers-reduced-motion: reduce)');

/** True when the visitor has asked the OS for less motion. */
export const reducedMotion = (): boolean => reduceQuery.matches;

export const clamp = (v: number, min = 0, max = 1): number => Math.min(max, Math.max(min, v));

/** Keyframes for a fade that rises into place, optionally out of a blur. */
export function rise(distance = 24, blur = 0): Keyframe[] {
  return [
    { opacity: 0, transform: `translateY(${distance}px)`, filter: `blur(${blur}px)` },
    { opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' },
  ];
}

/**
 * Creates an animation that holds its first frame until `play()` is called.
 * `fill: both` keeps the element hidden while it waits and in place once done.
 */
export function prepare(
  el: Element,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions,
): Animation {
  const animation = el.animate(keyframes, { easing: EASE_OUT, fill: 'both', ...options });
  animation.pause();
  return animation;
}

/**
 * Wraps each word of an element in spans so words can animate one by one.
 * With `mask`, each word sits in a clipping box so it can slide up from below.
 * Returns the spans to animate, in reading order.
 */
export function splitWords(el: HTMLElement, mask = false): HTMLElement[] {
  const words = (el.textContent ?? '').trim().split(/\s+/);
  el.textContent = '';
  return words.map((word, i) => {
    const inner = document.createElement('span');
    inner.textContent = word;
    inner.className = 'w';
    if (mask) {
      const box = document.createElement('span');
      box.className = 'word';
      box.append(inner);
      el.append(box);
    } else {
      el.append(inner);
    }
    if (i < words.length - 1) el.append(' ');
    return inner;
  });
}

/** Runs `fn` at most once per frame, for scroll and resize handlers. */
export function onFrame(fn: () => void): () => void {
  let queued = false;
  return () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      fn();
    });
  };
}
