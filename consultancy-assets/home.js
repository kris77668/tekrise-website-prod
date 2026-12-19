// Without JavaScript, all navigation links, services and examples are visible.
const menu = document.querySelector('.menu');
const mast = document.querySelector('.mast');
const expanded = button => button.getAttribute('aria-expanded') === 'true';
const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
menu.hidden = false;
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', !expanded(menu)));
document.addEventListener('click', event => {
  if (!mast.contains(event.target) || event.target.closest('a')) closeMenu();
});
document.addEventListener('focusin', event => {
  if (!mast.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && expanded(menu)) {
    closeMenu();
    menu.focus();
  }
});
matchMedia('(max-width: 840px)').addEventListener('change', closeMenu);

const more = document.querySelector('.more');
const catalogue = document.querySelector('#catalogue');
more.hidden = false;
catalogue.hidden = true;
more.addEventListener('click', () => {
  const open = !expanded(more);
  more.setAttribute('aria-expanded', open);
  more.querySelector('span').textContent = open ? 'Hide service list' : 'View all services';
  catalogue.hidden = !open;
  if (open && catalogue.getBoundingClientRect().top > innerHeight - 130) {
    more.scrollIntoView({block: 'start'});
  }
});

const options = document.querySelector('.options');
const panels = document.querySelector('.samples');
const tasks = [...options.querySelectorAll('button')];
function showTask(selected) {
  for (const task of tasks) {
    const active = selected === task;
    task.setAttribute('aria-pressed', active);
    document.getElementById(task.getAttribute('aria-controls')).setAttribute('aria-hidden', !active);
  }
}
for (const task of tasks) task.addEventListener('click', () => showTask(task));
options.hidden = false;
panels.classList.add('switchable');
showTask(tasks[0]);

const navLinks = [...document.querySelectorAll('nav a')];
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const link = navLinks.find(a => a.hash === '#' + entry.target.id);
    if (entry.isIntersecting) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}, {rootMargin: '-20% 0px -79% 0px'});
for (const link of navLinks) observer.observe(document.querySelector(link.hash));
