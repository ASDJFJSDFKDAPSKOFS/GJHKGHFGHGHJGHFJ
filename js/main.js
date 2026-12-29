'use strict';
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) menuButton.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
});
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) newsletterForm.addEventListener('submit', event => {
  event.preventDefault();
  const message = document.getElementById('newsletter-message');
  if (message) message.textContent = 'Спасибо! Форма пока работает в демонстрационном режиме.';
  newsletterForm.reset();
});

const secretButton = document.getElementById('secret-button');
const secretNote = document.getElementById('secret-note');
if (secretButton && secretNote) secretButton.addEventListener('click', () => {
  const isOpening = secretNote.hidden;
  secretNote.hidden = !isOpening;
  secretButton.setAttribute('aria-expanded', String(isOpening));
  if (isOpening) secretNote.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
