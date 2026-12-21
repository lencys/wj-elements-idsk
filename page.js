// Both the portal and the service preview use the same IDSK information bar.
customElements.define('idsk-header-bar', class extends HTMLElement {
    connectedCallback() {
        if (this.children.length) return;
        const id = this.closest('header') ? 'city-info' : 'service-info';
        this.innerHTML = `
            <div class="wrap">
                <wje-button color="primary" fill="link" data-info aria-expanded="false" aria-controls="${id}">
                    <span><span data-en="Unofficial demo of" data-de="Inoffizielle Demo von">Neoficiálna ukážka mesta</span> <strong>Lipový Brod</strong></span>
                    <wje-icon slot="end" name="caret-down" filled></wje-icon>
                </wje-button>
                <wje-dropdown placement="bottom-end" offset="5">
                    <wje-button color="primary" fill="link" slot="trigger">
                        <span data-en="English" data-de="Deutsch">Slovenčina</span>
                        <wje-icon slot="end" name="caret-down" filled></wje-icon>
                    </wje-button>
                    <wje-menu active aria-label="Jazyk lišty">
                        <wje-menu-item lang="sk" hidden>Slovenčina</wje-menu-item>
                        <wje-menu-item lang="en">English</wje-menu-item>
                        <wje-menu-item lang="de">Deutsch</wje-menu-item>
                    </wje-menu>
                </wje-dropdown>
            </div>
            <div class="wrap" id="${id}" hidden>
                <div>
                    <strong data-en="About this website" data-de="Über diese Website">O tejto stránke</strong>
                    <p data-en="Lipový Brod is a fictional town. This WJ Elements demo uses the IDSK 3.2.0 design." data-de="Lipový Brod ist eine fiktive Stadt. Dieses Beispiel zeigt WJ Elements im Design von IDSK 3.2.0.">Lipový Brod je vymyslené mesto. Na jeho stránke si môžete vyskúšať WJ Elements v dizajne IDSK 3.2.0.</p>
                </div>
                <div>
                    <strong data-en="Use sample data" data-de="Nur Testdaten verwenden">Použite vymyslené údaje</strong>
                    <p data-en="Reports stay in your browser. The language switch applies only to this bar." data-de="Meldungen bleiben in Ihrem Browser. Die Sprachwahl gilt nur für diese Leiste.">Podnety zostávajú v prehliadači. Výber jazyka sa vzťahuje len na túto lištu.</p>
                </div>
                <a href="https://github.com/lencys/wj-elements-idsk" data-en="Source code on GitHub" data-de="Quellcode auf GitHub">Zdrojový kód ukážky na GitHube</a>
            </div>`;
        const about = this.querySelector('[data-info]');
        const info = this.lastElementChild;
        about.onclick = () => {
            about.focus({ preventScroll: true });
            info.hidden = !info.hidden;
            about.setAttribute('aria-expanded', String(!info.hidden));
        };
        const picker = this.querySelector('wje-dropdown');
        setupHeaderDropdown(picker);
        const texts = this.querySelectorAll('[data-en]');
        for (const text of texts) text.dataset.sk = text.textContent;
        for (const item of picker.querySelectorAll('wje-menu-item')) {
            item.onclick = () => {
                this.lang = item.lang;
                for (const text of texts) text.textContent = text.dataset[this.lang];
                picker.querySelector('[hidden]').hidden = false;
                item.hidden = true;
                item.parentElement.setAttribute('aria-label', { sk: 'Jazyk lišty', en: 'Bar language', de: 'Sprache der Leiste' }[this.lang]);
                picker.querySelector('[slot="trigger"]').focus();
            };
        }
        this.onkeydown = event => {
            if (event.key === 'Escape' && !picker.contains(event.target) && !info.hidden) {
                about.click();
                about.focus();
            }
        };
    }
});

const header = document.querySelector('body > header');
const menu = document.querySelector('#menu');
const mobile = document.querySelector('#mobile');
setupHeaderDropdown(header.querySelector('.city-tools wje-dropdown'));

function setupHeaderDropdown(dropdown) {
    dropdown.addEventListener('wje-dropdown:open', () => dropdown.querySelector('wje-menu-item:not([hidden])').focus());
    dropdown.onkeydown = event => {
        if (event.key !== 'Escape') return;
        dropdown.onClose();
        dropdown.querySelector('[slot="trigger"]').focus();
    };
}

// Suggest the same services as the directory, then hand the full search to it.
const search = header.querySelector('form');
const query = search.querySelector('wje-input');
const submit = search.querySelector('wje-button');
const suggestions = search.querySelector('wje-menu');
function suggestServices() {
    const words = normalize(query.value.trim()).split(/\s+/);
    const matches = cards.filter(card => words.every(word => normalize(card.textContent + ' ' + card.dataset.keywords).includes(word)));
    suggestions.replaceChildren(...matches.slice(0, 5).map(card => {
        const item = document.createElement('wje-menu-item');
        item.setAttribute('href', card.getAttribute('href'));
        item.textContent = card.querySelector('h3').textContent;
        return item;
    }));
    suggestions.toggleAttribute('active', matches.length > 0);
}
function closeSearch() {
    query.hidden = true;
    suggestions.removeAttribute('active');
    submit.setAttribute('aria-expanded', 'false');
}
search.onsubmit = event => {
    event.preventDefault();
    if (query.hidden) {
        query.hidden = false;
        submit.setAttribute('aria-expanded', 'true');
        suggestServices();
        query.focus();
        return;
    }
    input.value = query.value;
    filterServices();
    closeSearch();
    location.hash = 'sluzby';
    if (!directory.hidden) results.focus();
};
query.addEventListener('wje-input:input', suggestServices);
search.onkeydown = event => {
    if (event.key === 'Escape') {
        closeSearch();
        submit.focus();
    } else if (event.target === query && !event.isComposing && ['Enter', 'ArrowDown'].includes(event.key)) {
        event.preventDefault();
        if (event.key === 'Enter') search.requestSubmit();
        else suggestions.firstElementChild?.focus();
    }
};
search.onfocusout = event => {
    if (event.relatedTarget && !search.contains(event.relatedTarget)) closeSearch();
};
document.addEventListener('pointerdown', event => {
    if (!query.hidden && !search.contains(event.target)) closeSearch();
});
search.onclick = event => {
    if (event.target.closest('wje-menu-item')) closeSearch();
};
const dismiss = document.querySelector('#close');
const background = document.querySelectorAll('body > :is(header, main, footer, .skip, .back-row, idsk-feedback-bar)');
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

function signIn(signedIn) {
    header.dataset.signedIn = String(signedIn);
    if (header.contains(opener) && opener !== menu) opener = header.querySelector(signedIn ? '[data-profile]' : '[data-login]');
}

login.onclick = () => {
    signIn(true);
    showProfile(true);
    profile.querySelector('wje-button').focus();
};
profile.querySelector('[data-switch-user]').onclick = () => {
    representation.textContent = representation.textContent === 'Vo vlastnom mene' ? 'Združenie Lipka' : 'Vo vlastnom mene';
};
profile.querySelector('[data-sign-out]').onclick = () => {
    signIn(false);
    showProfile(false);
    login.focus();
};

function openMenu(button, signedIn = false) {
    opener = button;
    showProfile(signedIn);
    mobile.open();
}
header.querySelector('[data-login]').onclick = () => {
    signIn(true);
    openMenu(header.querySelector('[data-profile]'), true);
};
header.querySelector('[data-profile]').onclick = event => openMenu(event.currentTarget, true);
menu.onclick = () => openMenu(menu, header.dataset.signedIn === 'true' || (!header.dataset.signedIn && document.body.hasAttribute('data-service')));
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
    const fragment = hash.slice(1);
    const target = document.getElementById(fragment);
    const styleAnchor = styleSections.some(section => fragment === 'styly-' + section.id);
    const key = styleAnchor ? 'styly' : fragment;
    const service = target?.matches('#detail article') ? target : null;
    const serviceError = key === 'idsk-3-04-sluzba';
    document.body.toggleAttribute('data-service', serviceError || key === 'idsk-3-05');
    document.querySelector('#feedback').reset();
    document.querySelector('#example-notes')?.setAttribute('hidden', '');
    document.querySelector('footer .footer-columns')?.remove();
    const isExample = serviceError || Object.hasOwn(indexNames, key) || Object.hasOwn(exampleGroups, key) || exampleCodes.some(code => exampleLink(code) === hash);
    const view = service ? detail : target === report || target === reports ? target : isExample || !target ? exampleView : directory;
    const active = view === exampleView && key.startsWith('idsk-') ? '#' + groupFor(key.slice(5)) : service ? '#sluzby' : '#' + key;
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
        if (!styleAnchor || !target) {
            showExample(isExample && !serviceError ? key : 'idsk-3-04');
        }
        if (styleAnchor) {
            const heading = document.getElementById(fragment);
            heading.focus({ preventScroll: true });
            heading.scrollIntoView();
        }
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
