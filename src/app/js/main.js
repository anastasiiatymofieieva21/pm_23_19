// Лабораторна робота №4. JavaScript і маніпуляції DOM

// ---------- Дані ----------
const personData = {
  firstName: 'Brian D.',
  lastName: 'Paterson'
};

const loremShort =
  "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, " +
  'when an unknown printer took a galley of type and scrambled it to make a type specimen book. ' +
  'It has survived not only five centuries, but also the leap into electronic typesetting, ' +
  'remaining essentially unchanged.';

const experience = [
  {
    period: '2021 - Present',
    company: 'Creative Agency',
    location: 'Chicago',
    position: 'Senior Web Designer',
    description: loremShort
  },
  {
    period: '2018 - 2021',
    company: 'Creative Market',
    location: 'United Kingdom',
    position: 'Graphic Designer',
    description: loremShort
  },
  {
    period: '2015 - 2018',
    company: 'Marketing Agency',
    location: 'United Kingdom',
    position: 'Marketing Manager',
    description: loremShort
  },
  {
    period: '2013 - 2015',
    company: 'Creative Agency',
    location: 'Chicago',
    position: 'Junior Web Designer',
    description: loremShort
  }
];

// ---------- Завдання 1: підстановка тексту в елемент за id ----------
function setText(id, text) {
  const element = document.getElementById(id);
  if (!element) return;
  element.textContent = text; // textContent: HTML не вставляється, лише текст
}

// ---------- Завдання 2: стрілки, що показують/ховають контент ----------
function initToggles() {
  const arrows = document.querySelectorAll('.toggle-arrow');

  arrows.forEach((arrow) => {
    arrow.addEventListener('click', () => {
      const target = document.getElementById(arrow.dataset.target);
      if (!target) return;

      // toggle повертає true, якщо клас щойно додали (контент сховано)
      const isHidden = target.classList.toggle('is-hidden');

      // стрілка обертається, коли контент сховано
      arrow.classList.toggle('rotated', isHidden);
      arrow.setAttribute('aria-expanded', String(!isHidden));
    });
  });
}

// ---------- Завдання 3: генерація розмітки з масиву ----------
function renderExperience(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = ''; // спочатку очищаємо контейнер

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

// ---------- Запуск після завантаження документа ----------
document.addEventListener('DOMContentLoaded', () => {
  setText('personFirstName', personData.firstName);
  setText('personLastName', personData.lastName);

  renderExperience('experience-list', experience);
  initToggles();
});