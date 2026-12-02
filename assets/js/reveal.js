import { clamp, onFrame, prepare, rise, splitWords } from './motion.js';
import { countUp } from './count.js';
const waiting = new Map();
const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting)
                continue;
            waiting.get(entry.target)?.();
            waiting.delete(entry.target);
            observer?.unobserve(entry.target);
        }
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' })
    : null;
/** Calls `play` the first time `el` scrolls into view. */
function whenVisible(el, play) {
    if (!observer)
        return play();
    waiting.set(el, play);
    observer.observe(el);
}
const delayOf = (el) => Number(el.getAttribute('data-delay') ?? 0);
const countWithin = (el) => {
    if (el.matches('[data-count]'))
        countUp(el);
    el.querySelectorAll('[data-count]').forEach(countUp);
};
/**
 * Scroll reveals:
 * - `[data-reveal]` rises into place as one block (`data-delay` in ms).
 * - `[data-stagger]` reveals its children one after another; the attribute
 *   value can name which children (a selector), defaulting to all of them.
 * Numbers marked `[data-count]` count up as their block appears.
 */
export function initReveals() {
    document.querySelectorAll('[data-reveal]').forEach((el) => {
        const a = prepare(el, rise(28), { duration: 900, delay: delayOf(el) });
        whenVisible(el, () => {
            a.play();
            countWithin(el);
        });
    });
    document.querySelectorAll('[data-stagger]').forEach((group) => {
        const selector = group.dataset.stagger || ':scope > *';
        const items = [...group.querySelectorAll(selector)];
        const animations = items.map((item, i) => prepare(item, rise(20), { duration: 800, delay: delayOf(group) + i * 75 }));
        whenVisible(group, () => {
            animations.forEach((a) => a.play());
            countWithin(group);
        });
    });
    initTimeline();
}
/** The process timeline: the rail draws across, each phase lights up as it passes. */
function initTimeline() {
    const steps = document.querySelector('[data-reveal-line]');
    if (!steps)
        return;
    const phases = [...steps.children];
    const railTime = 1600;
    const animations = [
        prepare(steps, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
            pseudoElement: '::after',
            duration: railTime,
            delay: 200,
            easing: 'cubic-bezier(.65, 0, .35, 1)',
        }),
        ...phases.flatMap((phase, i) => {
            const at = 200 + (railTime * i) / phases.length;
            return [
                prepare(phase, [
                    { opacity: 0, transform: 'scale(0)', backgroundColor: '#05080D' },
                    { opacity: 1, transform: 'scale(1.6)', backgroundColor: '#26A9E0', offset: 0.6 },
                    { opacity: 1, transform: 'scale(1)', backgroundColor: '#26A9E0' },
                ], { pseudoElement: '::before', duration: 600, delay: at }),
                prepare(phase, rise(18), { duration: 900, delay: at - 100 }),
            ];
        }),
    ];
    whenVisible(steps, () => animations.forEach((a) => a.play()));
}
/**
 * Section headlines: the grey continuation after the lead sentence fills in
 * word by word as you scroll, the way Linear's homepage reads.
 */
export function initScrollText() {
    const groups = [...document.querySelectorAll('.intro h2 > span, .statement > span')].map((span) => ({ span, words: splitWords(span) }));
    if (!groups.length)
        return;
    const update = () => {
        for (const { span, words } of groups) {
            const r = span.getBoundingClientRect();
            if (r.bottom < 0 || r.top > innerHeight)
                continue;
            const p = clamp((innerHeight * 0.92 - r.top) / (innerHeight * 0.5));
            const lit = p * words.length;
            words.forEach((w, i) => {
                w.style.opacity = (0.18 + 0.82 * clamp(lit - i)).toFixed(3);
            });
        }
    };
    const queued = onFrame(update);
    addEventListener('scroll', queued, { passive: true });
    addEventListener('resize', queued);
    update();
}
