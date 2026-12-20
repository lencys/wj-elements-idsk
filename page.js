const theme = document.querySelector('#theme');
theme.addEventListener('wje-toggle:change', () => {
    document.documentElement.dataset.theme = theme.checked ? 'idsk' : 'light';
});

const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const mobile = document.querySelector('#mobile');
const dismiss = document.querySelector('#close');
const background = document.querySelectorAll('body > :is(header, main, footer, .skip)');
let restoreFocus = false;

menu.addEventListener('click', () => mobile.open());
mobile.addEventListener('wje-sliding-container:beforeOpen', () => {
    restoreFocus = true;
    menu.setAttribute('aria-expanded', 'true');
    for (const part of background) part.inert = true;
});
mobile.addEventListener('wje-sliding-container:open', () => dismiss.focus());
mobile.addEventListener('wje-sliding-container:beforeClose', () => {
    menu.setAttribute('aria-expanded', 'false');
    for (const part of background) part.inert = false;
});
mobile.addEventListener('wje-sliding-container:afterClose', () => {
    if (restoreFocus) menu.focus();
});
dismiss.addEventListener('click', () => mobile.close());
mobile.addEventListener('click', event => {
    if (event.target.closest('a')) {
        restoreFocus = false;
        mobile.close();
    }
});
matchMedia('(max-width: 520px)').addEventListener('change', event => {
    if (!event.matches) mobile.close();
});

// wje-menu-item opens its own submenu. The page maps keyboard actions to menu items and links.
function menuKeys(event) {
    const item = event.target.closest('a, wje-menu-item');
    const group = item?.parentElement;
    if (!group?.matches('wje-menu')) return;
    const items = [...group.children];
    const parent = group.closest('wje-menu-item');
    const key = event.key;
    const horizontal = group.getAttribute('aria-orientation') === 'horizontal';
    if (parent && (key === 'Escape' || key === 'ArrowLeft')) {
        parent.click();
        parent.focus();
    } else if (item.matches('wje-menu-item') && ['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(key)) {
        if (item.getAttribute('aria-expanded') !== 'true') item.click();
        const links = item.querySelectorAll('a');
        links[key === 'ArrowUp' ? links.length - 1 : 0].focus();
    } else if (key === 'Home' || key === 'End') {
        items[key === 'Home' ? 0 : items.length - 1].focus();
    } else if ((horizontal ? ['ArrowLeft', 'ArrowRight'] : ['ArrowUp', 'ArrowDown']).includes(key)) {
        const direction = key === 'ArrowRight' || key === 'ArrowDown' ? 1 : -1;
        items[(items.indexOf(item) + direction + items.length) % items.length].focus();
    } else if (key === ' ' && item.matches('a')) item.click();
    else return;
    event.preventDefault();
}
nav.addEventListener('keydown', menuKeys);
mobile.addEventListener('keydown', menuKeys);
document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (menu.getAttribute('aria-expanded') === 'true') mobile.close();
    const open = nav.querySelector('wje-menu-item[aria-expanded="true"]');
    if (open) {
        open.click();
        open.focus();
    }
});

const form = document.querySelector('#hladat');
const input = form.querySelector('wje-input');
const reset = document.querySelector('#reset');
const results = document.querySelector('#sluzby h2');
const cards = [...document.querySelectorAll('.services a')];
const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

function filterServices() {
    const query = normalize(input.value.trim());
    const words = query.split(/\s+/);
    let count = 0;
    for (const card of cards) {
        const text = normalize(card.textContent + ' ' + card.dataset.keywords);
        card.hidden = !words.every(word => text.includes(word));
        if (!card.hidden) count++;
    }
    reset.hidden = !query;
    document.querySelector('#empty').hidden = count !== 0;
    results.textContent = !query ? 'Všetky služby' : count ? 'Nájdené služby (' + count + ')' : 'Nenašli sme žiadnu službu';
}

input.addEventListener('wje-input:input', filterServices);
input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) {
        event.preventDefault();
        form.requestSubmit();
    }
});
form.addEventListener('submit', event => {
    event.preventDefault();
    filterServices();
    results.focus({ preventScroll: true });
    results.scrollIntoView({ block: 'start' });
});
reset.addEventListener('click', () => {
    input.value = '';
    filterServices();
    input.focus();
});

// Each service is a real fragment link. Browser Back keeps the current search.
const detail = document.querySelector('#detail');
const directory = document.querySelector('#directory');
const title = document.title;
const reports = document.querySelector('#podnety');
const report = document.querySelector('#podnet');
function showPage() {
    const hash = location.hash || '#domov';
    const target = document.getElementById(hash.slice(1));
    const service = target?.matches('#detail article') ? target : null;
    const view = service ? detail : target === report || target === reports ? target : directory;
    for (const page of [directory, detail, reports, report]) page.hidden = page !== view;
    for (const part of document.querySelectorAll('.office, #otazky')) part.hidden = view === report || view === reports;
    for (const article of detail.querySelectorAll('article')) article.hidden = article !== service;
    for (const link of document.querySelectorAll('nav a')) {
        if (link.hash === (service ? '#sluzby' : hash)) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    }
    const content = service || view;
    document.querySelector('.skip').href = view === directory ? '#obsah' : '#' + content.id;
    if (view === directory) {
        document.title = title;
        if (target && location.hash) target.scrollIntoView();
        if (target === form) input.focus();
        return;
    }
    const heading = content.querySelector('h1');
    const trail = [{ id: 'domov', label: 'Domov', href: '#domov' }];
    if (service) trail.push({ id: 'sluzby', label: 'Služby', href: '#sluzby' });
    if (view === report) trail.push({ id: 'podnety', label: 'Podnety pre mesto', href: '#podnety' });
    trail.push({ id: content.id, label: heading.textContent });
    view.querySelector('wje-breadcrumbs').items = trail;
    document.title = heading.textContent + ' | Lipový Brod | Ukážka WJ Elements';
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showPage);
customElements.whenDefined('wje-breadcrumbs').then(showPage);
