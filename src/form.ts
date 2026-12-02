import { EASE_OUT, reducedMotion } from './motion.js';

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const EMAIL = /^\S+@\S+\.\S+$/;

const isValid = (el: Field): boolean => {
  const value = el.value.trim();
  return value !== '' && (el.type !== 'email' || EMAIL.test(value));
};

/** A short sideways shake that points at a field needing attention. */
const shake = (el: Element): void => {
  if (reducedMotion()) return;
  el.animate(
    [
      { transform: 'translateX(0)' },
      { transform: 'translateX(-6px)' },
      { transform: 'translateX(5px)' },
      { transform: 'translateX(-3px)' },
      { transform: 'translateX(0)' },
    ],
    { duration: 380, easing: 'ease-out' },
  );
};

/** Contact form: inline validation, then a confirmation message. */
export function initContactForm(): void {
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let first: Field | null = null;
    form.querySelectorAll<Field>('[required]').forEach((el) => {
      const ok = isValid(el);
      el.closest('.field')?.classList.toggle('invalid', !ok);
      el.setAttribute('aria-invalid', String(!ok));
      if (!ok) {
        shake(el);
        first ??= el;
      }
    });
    if (first) {
      status.textContent = '';
      (first as Field).focus();
      return;
    }

    // TODO: send to the real form endpoint (for example Formspree) before launch.
    status.textContent = 'Inquiry sent. We’ll reply within 48 hours.';
    if (!reducedMotion()) {
      status.animate(
        [
          { opacity: 0, transform: 'translateY(6px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 500, easing: EASE_OUT },
      );
    }
    form.reset();
  });

  form.addEventListener('input', (e) => {
    const el = e.target as Field;
    const field = el.closest('.field');
    if (field?.classList.contains('invalid') && el.value.trim()) {
      field.classList.remove('invalid');
      el.setAttribute('aria-invalid', 'false');
    }
  });
}
