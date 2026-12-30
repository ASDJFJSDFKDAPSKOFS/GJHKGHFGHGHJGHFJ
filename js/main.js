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

// Вставь сюда URL веб-приложения Google Apps Script после настройки Code.gs.
const NOTIFY_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyPcLuRKK1ZxkTt8sS3OMNUj1fKD94d6Xy11PBv1-JvQ_rF_e9nhDsMPQqrb8h5zu8Djg/exec';
const NOTIFY_SESSION_KEY = 'cicada337_part01_notice_sent';

function notifyPartOneFound() {
  if (!NOTIFY_ENDPOINT.startsWith('https://script.google.com/macros/s/')) return;

  // Не отправлять повторно при каждом повторном нажатии в той же вкладке.
  try {
    if (sessionStorage.getItem(NOTIFY_SESSION_KEY) === '1') return;
    sessionStorage.setItem(NOTIFY_SESSION_KEY, '1');
  } catch (error) {
    // Если хранилище браузера недоступно, всё равно отправляем уведомление.
  }

  fetch(NOTIFY_ENDPOINT, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ project: 'CICADA 337', event: 'CICADA337_PART01_FOUND' })
  }).catch(error => console.error('Не удалось отправить уведомление:', error));
}

const secretButton = document.getElementById('secret-button');
const secretNote = document.getElementById('secret-note');
if (secretButton && secretNote) secretButton.addEventListener('click', () => {
  const isOpening = secretNote.hidden;
  secretNote.hidden = !isOpening;
  secretButton.setAttribute('aria-expanded', String(isOpening));
  if (isOpening) {
    secretNote.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    notifyPartOneFound();
  }
});
