import { initContactForm } from './form.js';
import { initHeader } from './header.js';
import { playHeroIntro, tiltFrameOnScroll } from './hero.js';
import { reducedMotion } from './motion.js';
import { initMagneticButtons, initSpotlight } from './pointer.js';
import { initReveals, initScrollText } from './reveal.js';
initHeader();
initContactForm();
initSpotlight();
if (!reducedMotion()) {
    playHeroIntro();
    tiltFrameOnScroll();
    initReveals();
    initScrollText();
    initMagneticButtons();
}
// Lifts the pre-paint hiding set in CSS; the hero animations now hold their first frame.
document.documentElement.classList.add('ready');
