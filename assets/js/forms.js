document.querySelectorAll('[data-demo-form]').forEach((form) => {
  const button = form.querySelector('button[type="submit"]');
  const result = document.querySelector('#demo-result');
  button.disabled = false;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    result.replaceChildren();
    const title = document.createElement('h2');
    title.textContent = 'Демо заполнено';
    const notice = document.createElement('p');
    notice.textContent = 'Заявка не отправлена. Это демонстрационный режим.';
    result.append(title, notice);
    for (const [name, value] of new FormData(form)) {
      const line = document.createElement('p');
      line.textContent = `${name}: ${value}`;
      result.append(line);
    }
    result.hidden = false;
    result.focus();
  });
});
