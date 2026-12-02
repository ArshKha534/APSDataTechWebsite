import { reducedMotion } from './motion.js';
const NUMBER = /^([^\d]*)([\d,]*\.?\d+)(.*)$/;
/**
 * Counts a figure such as "$2.5M", "14,800+" or "3×" up from zero,
 * keeping its prefix, suffix, decimals and thousands separators.
 */
export function countUp(el, duration = 1400) {
    if (reducedMotion() || el.dataset.counted)
        return;
    const match = (el.textContent ?? '').trim().match(NUMBER);
    if (!match)
        return;
    el.dataset.counted = 'true';
    const [, prefix = '', raw = '0', suffix = ''] = match;
    const target = parseFloat(raw.replace(/,/g, ''));
    const decimals = (raw.split('.')[1] ?? '').length;
    const grouped = raw.includes(',');
    const format = (v) => {
        const fixed = v.toFixed(decimals);
        const body = grouped
            ? Number(fixed).toLocaleString('en-US', { minimumFractionDigits: decimals })
            : fixed;
        return prefix + body + suffix;
    };
    // Reserve the final width so neighbouring text does not shift while counting.
    el.style.minWidth = `${el.getBoundingClientRect().width}px`;
    const start = performance.now();
    const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = format(target * eased);
        if (t < 1)
            requestAnimationFrame(tick);
        else
            el.textContent = format(target);
    };
    el.textContent = format(0);
    requestAnimationFrame(tick);
}
