const form = document.getElementById('requestForm');
const result = document.getElementById('result');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const service = data.get('service');
  const name = data.get('name') || 'کاربر';
  result.textContent = `${name}، درخواست آزمایشی «${service}» ثبت محلی شد. این اطلاعات ارسال نشده است.`;
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
const form = document.getElementById('requestForm');
const result = document.getElementById('result');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const service = data.get('service');
  const name = data.get('name') || 'کاربر';
  result.textContent = `${name}، درخواست آزمایشی «${service}» ثبت محلی شد. این اطلاعات ارسال نشده است.`;
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
