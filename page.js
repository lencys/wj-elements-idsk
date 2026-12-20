const theme = document.querySelector('#theme');
theme.addEventListener('wje-toggle:change', () => {
    document.documentElement.dataset.theme = theme.checked ? 'idsk' : 'light';
});

const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menu.focus();
    }
});

const form = document.querySelector('form');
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
function showPage() {
    const hash = location.hash || '#domov';
    const target = document.getElementById(hash.slice(1));
    const service = target?.matches('article') ? target : null;
    document.querySelector('.skip').href = service ? hash : '#obsah';
    directory.hidden = !!service;
    detail.hidden = !service;
    for (const article of detail.querySelectorAll('article')) article.hidden = article !== service;
    for (const link of nav.querySelectorAll('a')) {
        if (link.hash === (service ? '#sluzby' : hash)) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    }
    if (service) {
        const heading = service.querySelector('h1');
        document.querySelector('wje-breadcrumbs').items = [
            { id: 'domov', label: 'Domov', href: '#domov' },
            { id: 'sluzby', label: 'Služby', href: '#sluzby' },
            { id: service.id, label: heading.textContent }
        ];
        document.title = heading.textContent + ' | Lipový Brod | Ukážka WJ Elements';
        heading.focus({ preventScroll: true });
        window.scrollTo(0, 0);
    } else {
        document.title = title;
        if (target && location.hash) target.scrollIntoView();
        if (target === form) input.focus();
    }
}
window.addEventListener('hashchange', showPage);
customElements.whenDefined('wje-breadcrumbs').then(showPage);
