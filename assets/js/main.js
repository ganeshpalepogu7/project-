// assets/js/main.js

/**
 * Core UI script for the Ganesh portfolio.
 * - Sets the current year in the footer.
 * - Handles dark‑mode toggle (persisted in localStorage).
 * - Provides accessible client‑side validation for the contact form.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Footer year -------------------------------------------------------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Dark‑mode toggle --------------------------------------------------
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    const applyTheme = (theme) => {
      document.documentElement.dataset.theme = theme;
      toggle.setAttribute('aria-pressed', theme === 'dark');
      localStorage.setItem('theme', theme);
    };
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved || (prefersDark ? 'dark' : 'light');
    applyTheme(initial);
    toggle.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // ---- Contact form validation -------------------------------------------
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();
      const errors = [];
      if (!name) errors.push('Name is required.');
      if (!email) errors.push('Email is required.');
      else if (!/^\S+@\S+\.\S+$/.test(email)) errors.push('Email format is invalid.');
      if (!message) errors.push('Message is required.');
      if (errors.length) {
        status.textContent = errors.join(' ');
        status.setAttribute('role', 'alert');
        status.classList.remove('sr-only');
      } else {
        status.textContent = 'Thank you! Your message has been received.';
        status.setAttribute('role', 'status');
        status.classList.remove('sr-only');
        form.reset();
      }
    });
  }
});
