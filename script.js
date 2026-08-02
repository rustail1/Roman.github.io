const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.navigation');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();


const backToTopButton = document.querySelector('#back-to-top');
if (backToTopButton) {
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    if (history.replaceState) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  });
}

const projectsToggle = document.querySelector('.projects-toggle');
const additionalProjects = document.querySelector('#additional-projects');

if (projectsToggle && additionalProjects) {
  projectsToggle.addEventListener('click', () => {
    const willOpen = projectsToggle.getAttribute('aria-expanded') !== 'true';
    projectsToggle.setAttribute('aria-expanded', String(willOpen));
    additionalProjects.hidden = !willOpen;

    const label = projectsToggle.querySelector('.projects-toggle-label');
    if (label) {
      label.textContent = willOpen
        ? 'Скрыть дополнительные проекты'
        : 'Показать ещё 3 проекта';
    }
  });
}
