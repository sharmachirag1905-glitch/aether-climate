import './style.css';
import './assistant.js';
import { renderSiteShell } from './site-shell.js';

renderSiteShell();

if (document.querySelector('#ac-scene')) {
  import('./air-conditioner.js').catch((error) => {
    console.error('Unable to load the interactive air conditioner model.', error);
    const fallback = document.querySelector('#ac-scene .scene-fallback');
    if (fallback) fallback.textContent = 'The interactive 3D preview is unavailable in this browser.';
  });
}

const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    primaryNav.classList.toggle('is-open', !isOpen);
  });
  primaryNav.addEventListener('click', (event) => {
    if (event.target instanceof HTMLElement && event.target.closest('a')) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
      primaryNav.classList.remove('is-open');
    }
  });
}

const requestForm = document.querySelector('#service-request');
const requestFeedback = document.querySelector('#request-feedback');

if (requestForm instanceof HTMLFormElement && requestFeedback) {
  requestForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!requestForm.reportValidity()) return;

    const formData = new FormData(requestForm);
    const summary = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      formData.get('phone') ? `Phone: ${formData.get('phone')}` : '',
      `Borough: ${formData.get('borough')}`,
      `Service: ${formData.get('service')}`,
      `Timing: ${formData.get('timing')}`,
      formData.get('details') ? `Details: ${formData.get('details')}` : '',
    ].filter(Boolean);

    requestFeedback.hidden = false;
    requestFeedback.innerHTML = `
      <div class="feedback-card">
        <span class="feedback-icon" aria-hidden="true">✓</span>
        <div><p class="eyebrow">REQUEST PREPARED · NOT SENT</p>
          <h2>Your details are ready to review.</h2>
          <p>This site is not connected to a booking service. Your information stays in this page and has not been sent or saved. Copy this summary if you would like to keep it.</p>
          <pre class="request-summary"></pre>
        </div>
      </div>`;
    requestFeedback.querySelector('.request-summary').textContent = summary.join('\n');
    requestFeedback.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  });

  requestForm.addEventListener('input', () => {
    requestFeedback.hidden = true;
    requestFeedback.replaceChildren();
  });
}

document.querySelectorAll('.assistant-prompt').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('#assistant-widget')?.dispatchEvent(
      new CustomEvent('assistant:prompt', { detail: button.dataset.prompt }),
    );
  });
});
