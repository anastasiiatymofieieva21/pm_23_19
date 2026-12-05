

// ---------- Завдання 2: завантаження даних через Fetch API ----------
async function loadData(url) {
  const response = await fetch(url);          
  if (!response.ok) {                         
    throw new Error('Помилка завантаження: ' + response.status);
  }
  return response.json();                     
}
// Службове повідомлення про помилку
function showError(message) {
  const box = document.getElementById('dataError');
  if (!box) return;
  box.textContent = message;
  box.classList.remove('d-none');
}

// ---------- Підстановка тексту в елемент за id  ----------
function setText(id, text) {
  const element = document.getElementById(id);
  if (!element) return;
  element.textContent = text;
}

// ---------- Стрілки-перемикачі  ----------
function initToggles() {
  const arrows = document.querySelectorAll('.toggle-arrow');

  arrows.forEach((arrow) => {
    arrow.addEventListener('click', () => {
      const target = document.getElementById(arrow.dataset.target);
      if (!target) return;

      const isHidden = target.classList.toggle('is-hidden');
      arrow.classList.toggle('rotated', isHidden);
      arrow.setAttribute('aria-expanded', String(!isHidden));
    });
  });
}

// ---------- Генерація розмітки з масиву ----------
function renderExperience(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';

  const markup = items
    .map(
      (item) => `
        <div class="experience-item d-flex mb-4">
          <div class="date-col me-4">
            <span class="vertical-date">${item.period}</span>
          </div>
          <div class="info-col">
            <p class="company-name mb-0">${item.company}</p>
            <p class="company-location mb-1">${item.location}</p>
            <h6 class="job-title">${item.position}</h6>
            <p class="job-desc">${item.description}</p>
          </div>
        </div>`
    )
    .join('');

  container.insertAdjacentHTML('beforeend', markup);
}

// ---------- Завдання 3: використання завантажених даних ----------
document.addEventListener('DOMContentLoaded', async () => {
  initToggles(); 

  try {
    const data = await loadData('data.json');

    setText('personFirstName', data.person.firstName);
    setText('personLastName', data.person.lastName);
    renderExperience('experience-list', data.jobs);
  } catch (error) {
    showError('Не вдалося завантажити дані. Запустіть сторінку через локальний сервер.');
    console.error(error);
  }
});