const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

document.getElementById('contactForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    'Заявка с сайта WEBCRAFT',
    `Имя: ${data.get('name')}`,
    `Задача: ${data.get('task')}`,
    `Описание: ${data.get('message') || 'Не указано'}`
  ].join('\\n');
  const note = document.getElementById('formNote');
  try {
    await navigator.clipboard.writeText(message);
    note.textContent = 'Заявка скопирована. Теперь её можно вставить в сообщение заказчику/разработчику.';
  } catch {
    note.textContent = 'Автокопирование недоступно в этом браузере. Выделите данные формы и скопируйте их вручную.';
  }
});
