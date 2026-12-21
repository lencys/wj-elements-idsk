const theme = document.querySelector('#theme');
theme.addEventListener('wje-toggle:change', () => {
    document.documentElement.dataset.theme = theme.checked ? 'idsk' : 'light';
});

const menu = document.querySelector('#menu');
const mobile = document.querySelector('#mobile');
const dismiss = document.querySelector('#close');
const background = document.querySelectorAll('body > :is(header, main, footer, .skip)');
let restoreFocus = false;
let opener = menu;
const profile = document.querySelector('#mobile-profile');
const login = document.querySelector('#demo-login');
const representation = profile.querySelector('dd:last-child');

function showProfile(signedIn) {
    login.hidden = signedIn;
    profile.hidden = !signedIn;
    document.querySelector('#drawer-actions').hidden = !signedIn;
    representation.textContent = 'Vo vlastnom mene';
}

login.onclick = () => {
    showProfile(true);
    profile.querySelector('wje-button').focus();
};
profile.querySelector('[data-switch-user]').onclick = () => {
    representation.textContent = representation.textContent === 'Vo vlastnom mene' ? 'Združenie Lipka' : 'Vo vlastnom mene';
};
profile.querySelector('[data-sign-out]').onclick = () => {
    showProfile(false);
    login.focus();
};

function openMenu(button, signedIn = false) {
    opener = button;
    showProfile(signedIn);
    mobile.open();
}
menu.addEventListener('click', () => openMenu(menu));
mobile.addEventListener('wje-sliding-container:beforeOpen', () => {
    restoreFocus = true;
    menu.setAttribute('aria-expanded', 'true');
    for (const part of background) part.inert = true;
});
mobile.addEventListener('wje-sliding-container:open', () => {
    if (!mobile.contains(document.activeElement) || document.activeElement === mobile) dismiss.focus();
});
mobile.addEventListener('wje-sliding-container:beforeClose', () => {
    menu.setAttribute('aria-expanded', 'false');
    for (const part of background) part.inert = false;
});
mobile.addEventListener('wje-sliding-container:afterClose', () => {
    profile.hidden = true;
    if (restoreFocus) opener.focus();
});
dismiss.addEventListener('click', () => mobile.close());
mobile.addEventListener('click', event => {
    if (event.target.closest('[href]')) {
        restoreFocus = false;
        mobile.close();
    }
});
matchMedia('(max-width: 760px)').addEventListener('change', event => {
    if (!event.matches) mobile.close();
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') mobile.close();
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

const drawerSearch = document.querySelector('#drawer-search');
drawerSearch.onsubmit = event => {
    event.preventDefault();
    input.value = drawerSearch.querySelector('wje-input').value;
    filterServices();
    restoreFocus = false;
    mobile.close();
    location.hash = 'sluzby';
    if (!directory.hidden) results.focus();
};
drawerSearch.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing && event.target.matches('wje-input')) {
        event.preventDefault();
        drawerSearch.requestSubmit();
    }
});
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
// Both layouts use the same parent destination and a Slovak accessible name.
function setTrail(crumbs, items) {
    crumbs.items = items;
    const parent = items.at(-2);
    const back = document.createElement('wje-button');
    back.classList.add('trail-back');
    back.setAttribute('href', parent.href);
    back.setAttribute('fill', 'link');
    back.setAttribute('color', 'primary');
    back.innerHTML = '<wje-icon name="arrow-left" slot="start"></wje-icon>';
    back.append(parent.label);
    if (crumbs.nextElementSibling?.matches('.trail-back')) crumbs.nextElementSibling.remove();
    crumbs.after(back);
}

let previousRoute;
function showPage(event) {
    if (event?.oldURL) previousRoute = new URL(event.oldURL).hash || '#domov';
    const hash = location.hash || '#domov';
    const target = document.getElementById(hash.slice(1));
    const service = target?.matches('#detail article') ? target : null;
    const key = hash.slice(1);
    const isExample = Object.hasOwn(indexNames, key) || Object.hasOwn(exampleGroups, key) || exampleCodes.some(code => exampleLink(code) === hash);
    const view = service ? detail : target === report || target === reports ? target : isExample || !target ? exampleView : directory;
    const active = view === exampleView && key.startsWith('idsk-') ? '#' + groupFor(key.slice(5)) : service ? '#sluzby' : hash;
    for (const page of [directory, detail, reports, report, exampleView]) page.hidden = page !== view;
    for (const part of document.querySelectorAll('.office, #otazky')) part.hidden = view !== directory && view !== detail;
    for (const article of detail.querySelectorAll('article')) article.hidden = article !== service;
    for (const link of document.querySelectorAll('nav wje-menu-item[href]')) {
        if (link.getAttribute('href') === active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    }
    const content = service || view;
    document.querySelector('.skip').href = view === directory ? '#obsah' : '#' + content.id;
    if (view === exampleView) {
        showExample(isExample ? key : 'idsk-3-04');
        return;
    }
    exampleView.replaceChildren();
    if (view === directory) {
        document.title = title;
        if (target && location.hash) target.scrollIntoView();
        if (target === form) input.focus();
        if (target?.id === 'sluzby') results.focus({ preventScroll: true });
        return;
    }
    const heading = content.querySelector('h1');
    const trail = [{ id: 'domov', label: 'Domov', href: '#domov' }];
    if (service) trail.push({ id: 'sluzby', label: 'Služby', href: '#sluzby' });
    if (view === report) trail.push({ id: 'podnety', label: 'Podnety pre mesto', href: '#podnety' });
    trail.push({ id: content.id, label: heading.textContent });
    setTrail(view.querySelector('wje-breadcrumbs'), trail);
    document.title = heading.textContent + ' | Lipový Brod | Ukážka WJ Elements';
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
}
// The skip link and back-to-top button keep the current route and any form draft.
document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault();
    document.querySelector('main').focus();
    document.querySelector('main').scrollIntoView();
});
document.querySelector('#back-top').addEventListener('click', event => {
    event.preventDefault();
    document.querySelector('.skip').focus({ preventScroll: true });
    window.scrollTo(0, 0);
});
window.addEventListener('hashchange', showPage);
customElements.whenDefined('wje-breadcrumbs').then(showPage);
