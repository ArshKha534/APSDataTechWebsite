import { EASE_SPRING } from './motion.js';
/** A soft light that follows the cursor across cards (drawn in CSS from --mx/--my). */
export function initSpotlight() {
    document.querySelectorAll('.card, .caps li').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty('--mx', `${e.clientX - r.left}px`);
            el.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
    });
}
/** Primary buttons lean toward the cursor and spring back when it leaves. */
export function initMagneticButtons() {
    if (!matchMedia('(pointer: fine)').matches)
        return;
    document.querySelectorAll('.btn-light').forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
            const r = btn.getBoundingClientRect();
            const x = (e.clientX - r.left - r.width / 2) * 0.18;
            const y = (e.clientY - r.top - r.height / 2) * 0.3;
            btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        });
        btn.addEventListener('pointerleave', () => {
            const from = btn.style.transform;
            btn.style.transform = '';
            if (from) {
                btn.animate([{ transform: from }, { transform: 'translate(0, 0)' }], {
                    duration: 550,
                    easing: EASE_SPRING,
                });
            }
        });
    });
}
