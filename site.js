const nav = document.querySelector('nav');
const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');
const categories = [...document.querySelectorAll('.categories a')];
const panels = [...document.querySelectorAll('.category')];
const sections = [...document.querySelectorAll('main > section')];

function setNav(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setNav(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setNav(false);
    toggle.focus();
  }
});

// Use normal links so each category can be bookmarked or opened separately.
function selectCategory(link) {
  for (const category of categories) {
    if (category === link) category.setAttribute('aria-current', 'true');
    else category.removeAttribute('aria-current');
  }
  for (const panel of panels) panel.hidden = '#' + panel.id !== link.hash;
}

function showMenu() {
  menu.scrollIntoView({block: 'start'});
}

function followHash() {
  const selected = categories.find(link => link.hash === location.hash);
  if (selected) {
    selectCategory(selected);
    showMenu();
  } else if (location.hash === '#menu') {
    showMenu();
  }
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  const category = categories.find(item => item.hash === link.hash);
  if (!category) return;
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.hash !== location.hash) history.pushState(null, '', link.hash);
    selectCategory(category);
    // Only jump to the menu when following a link from another section.
    if (link !== category) showMenu();
    category.focus({preventScroll: true});
  });
});

function highlightSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = atEnd ? 'visit' : sections.filter(section =>
    section.getBoundingClientRect().top <= window.innerHeight * .4
  ).pop()?.id || 'home';
  for (const link of nav.querySelectorAll('a')) {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

selectCategory(categories[0]);
window.addEventListener('hashchange', followHash);
window.addEventListener('load', followHash);
window.addEventListener('scroll', highlightSection, {passive: true});
highlightSection();
