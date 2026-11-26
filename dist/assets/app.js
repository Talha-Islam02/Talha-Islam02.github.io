const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
function closeMenu() {
  if (!menu || !navigation) return;
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
  navigation.dataset.open = 'false';
}
if (menu && navigation) {
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.dataset.open = String(open);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu(); menu.focus();
    }
  });
  matchMedia('(min-width: 651px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
}
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), {threshold: 0.06});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  document.documentElement.classList.add('motion-ready');
}
const progress = document.querySelector('.scroll-progress');
let queued = false;
function updateScroll() {
  const total = document.documentElement.scrollHeight - innerHeight;
  if (progress) progress.style.transform = `scaleX(${total > 0 ? Math.min(1,Math.max(0,scrollY/total)) : 0})`;
  queued = false;
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(updateScroll); } }, {passive: true});
addEventListener('resize', updateScroll); updateScroll();
if ('ResizeObserver' in window) new ResizeObserver(updateScroll).observe(document.body);
document.querySelectorAll('details').forEach(details => details.addEventListener('toggle', updateScroll));
// Project anchors open their containing disclosure when linking to deeper content.
function openAnchorDetails() {
  let target;
  try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
  if (!target) return;
  for (let el = target; el; el = el.parentElement) {
    if (el.tagName === 'DETAILS') el.open = true;
  }
}
addEventListener('hashchange', openAnchorDetails);
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => {
  let target;
  try { target = document.getElementById(decodeURIComponent(link.hash.slice(1))); } catch { return; }
  if (target?.tagName === 'DETAILS') target.open = true;
}));
openAnchorDetails();
if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navigation?.querySelectorAll('a[href^="#"]').forEach(a => {
      const active = a.getAttribute('href') === '#' + entry.target.id;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }), {rootMargin:'-15% 0px -65% 0px'});
  document.querySelectorAll('main section[id]').forEach(section => navObserver.observe(section));
}
if (!reduceMotion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.spotlight').forEach(card => card.addEventListener('pointermove', event => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - box.left}px`);
    card.style.setProperty('--my', `${event.clientY - box.top}px`);
  }));
}
const explanations = {
  tenancy: 'Separate database schemas and firm-specific permissions keep tenant data boundaries explicit.',
  rules: 'A versioned questionnaire catalogue and configurable rules show, hide, or require questions based on earlier answers.',
  screening: 'SECO and FINMA list scrapers support potential-match assessment, with review decisions and their rationale retained in audit records.'
};
const diagramTabs = [...document.querySelectorAll('.diagram-tabs button')];
const architecture = document.querySelector('.architecture');
const explanation = document.querySelector('#diagram-explanation');
function selectDiagramTab(tab) {
  if (!architecture || !explanation) return;
  const focus = tab.dataset.focus;
  diagramTabs.forEach(button => {
    const selected = button === tab;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  architecture.dataset.active = focus;
  explanation.textContent = explanations[focus];
  explanation.setAttribute('aria-labelledby', tab.id);
}
diagramTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectDiagramTab(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % diagramTabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + diagramTabs.length) % diagramTabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = diagramTabs.length - 1;
    if (next === undefined) return;
    event.preventDefault(); selectDiagramTab(diagramTabs[next]); diagramTabs[next].focus();
  });
});
if (diagramTabs.length) selectDiagramTab(diagramTabs[0]);
