// Classic scripts also work when index.html is opened from an extracted ZIP.
window.idskPages = {};
window.idskCookies = { analytics: false, preferences: false };

const exampleNames = {
    '1.01': 'Hlavička',
    '1.02': 'Päta',
    '1.03': 'Tlačidlo',
    '1.04': 'Oznámenie o používaní cookies',
    '1.05': 'Textové pole',
    '1.06': 'Viacriadkové textové pole',
    '1.07': 'Rozbaľovací zoznam',
    '1.08': 'Zaškrtávacie pole',
    '1.09': 'Prepínacie pole',
    '1.10': 'Prehľad s chybovými hláseniami',
    '1.11': 'Pole na nahratie súboru',
    '1.12': 'Akordeón',
    '1.13': 'Omrvinková navigácia',
    '1.14': 'Informačná lišta',
    '1.15': 'Lišta spätnej väzby',
    '1.16': 'Oznamovacia lišta',
    '1.17': 'Kartička',
    '1.18': 'Rázcestník',
    '1.19': 'Dátová lišta',
    '1.20': 'Vysvetlivka',
    '1.21': 'Oddeľovač',
    '1.22': 'Vysvetlivka označenia povinných polí',
    '1.23': 'Záložky',
    '1.24': 'Modálne okno',
    '1.25': 'Štítok a odznak',
    '1.26': 'Krokovník',
    '1.27': 'Odkaz',
    '1.28': 'Tabuľka',
    '1.29': 'Paginácia',
    '1.30': 'Tlačidlo Späť hore',
    '1.31': 'Preskočiť na hlavný obsah',
    '1.32': 'Bočný obsah',
    '2.01': 'Obal stránky',
    '2.02': 'Základná sekcia',
    '2.03': 'Navigácia formulárovými krokmi',
    '2.04': 'Výberová otázka',
    '2.05': 'Zaškrtávacia otázka',
    '2.06': 'Skupina vstupných polí',
    '2.07': 'Adresa',
    '2.08': 'Kontaktné informácie',
    '2.09': 'Akordeónový zoznam',
    '2.10': 'Hlavná sekcia',
    '2.11': 'Obsahová sekcia',
    '2.12': 'Odkazová sekcia',
    '2.13': 'Kartová mriežka',
    '2.14': 'Rázcestníková mriežka',
    '2.15': 'Sekcia zhrnutie',
    '2.16': 'Vyhlásenie',
    '3.01': 'Bočné menu hlavičky',
    '3.02': 'Pridávanie a odoberanie polí',
    '3.03': 'Nastavenia cookies',
    '3.04': 'Chyba 404',
    '3.05': 'Úspešné odoslanie',
    '3.06': 'Formulárová strana',
    '3.07': 'Dynamický krok bez obsahu',
    '3.08': 'Zhrnutie',
    '3.09': 'Domovská stránka',
    '3.10': 'Vyhlásenie o prístupnosti'
};

const exampleGroups = {
    sablony: { prefix: '3', name: 'Šablóny stránok', icon: 'layout', description: 'Mestský portál, elektronická služba, vyhlásenie a chybová stránka.' },
    vzory: { prefix: '2', name: 'Vzory', icon: 'layout-grid', description: 'Sekcie stránky, skupiny polí, navigácia medzi krokmi a zhrnutie.' },
    komponenty: { prefix: '1', name: 'Komponenty', icon: 'components', description: 'Ovládacie prvky, navigácia, hlásenia a zobrazenie údajov.' }
};
const footerPages = {
    mapa: ['Mapa sídla', `<h2>Služby mesta</h2>
        <ul><li><a href="#sluzby">Služby pre občanov</a></li><li><a href="#idsk-3-06">Rezervácia návštevy</a></li>
        <li><a href="#podnet">Pridať podnet</a></li><li><a href="#podnety">Zoznam podnetov</a></li></ul>
        <h2>Mestský úrad</h2><ul><li><a href="#idsk-3-09">Mestský portál</a></li><li><a href="#oznamy">Oznamy</a></li>
        <li><a href="#hodiny">Úradné hodiny</a></li><li><a href="#kontakt">Kontakt</a></li></ul>
        <a href="#katalog">Katalóg ukážok IDSK</a>`],
    metodika: ['Metodické usmernenia', `<p>Portál Lipový Brod slúži na skúšanie komponentov IDSK 3.2.0 v bežnom HTML.</p>
        <a href="#katalog">Prejsť príklady</a><a href="#rozdiely">Rozdiely oproti návrhu</a>
        <a href="https://idsk.gov.sk/">Usmernenia dizajnového systému IDSK</a>`],
    oznamy: ['Oznamy', `<h2>Opravy v uliciach</h2><p>V <a href="#podnety">zozname podnetov</a> si môžete pozrieť stav nahlásených porúch.</p>
        <h2>Výmena nádoby na odpad</h2><p>Pred podaním žiadosti si pripravte číslo domu a fotografiu poškodenej nádoby. <a href="#odpad">Ako požiadať o výmenu</a></p>`],
    bezpecnost: ['Základné zásady bezpečnosti', `<p>V tejto ukážke používajte vymyslené mená a skúšobné súbory bez osobných údajov.</p>
        <p>Prihlásenie iba zobrazí vzorový profil. Ukážka od vás nepýta heslo ani údaje z dokladov.</p>`],
    sukromie: ['Ochrana osobných údajov', `<p>Podnety, skúšobné rezervácie a prílohy zostávajú v pamäti otvorenej stránky. Obnovením stránky ich vymažete.</p>
        <p>Spätná väzba sa nikam neodosiela. Knižnica WJ Elements sa načítava zo siete jsDelivr.</p>
        <a href="#idsk-3-03">Nastavenia cookies</a>`]
};
const indexNames = { katalog: 'Ukážky IDSK', styly: 'Štýly a ikony', rozdiely: 'Rozdiely oproti IDSK' };
for (const [key, [title]] of Object.entries(footerPages)) indexNames[key] = title;
const exampleLink = code => '#idsk-' + code.replace('.', '-');
const exampleCodes = Object.keys(exampleNames);
const groupFor = code => Object.keys(exampleGroups).find(key => exampleGroups[key].prefix === code[0]);
const exampleView = document.querySelector('#example');

function catalogPage(key) {
    if (Object.hasOwn(footerPages, key)) return { html: `<div class="demo-stack statement">${footerPages[key][1]}</div>` };
    if (key === 'styly') return {
        html: `<div class="demo-stack">
            <h2>Typografia</h2>
            <p class="lead">Source Sans 3. Písmo je uložené priamo v šablóne.</p>
            <h3>Úradné hodiny mestského úradu</h3>
            <p>V stredu vybavíte žiadosť do 17.00. <a href="#hodiny">Pozrieť všetky dni</a></p>
            <h2>Farby a interakcie</h2>
            <div class="demo-grid">${Object.entries({
                top: 'Hlavička', link: 'Odkaz', primary: 'Primárna akcia', text: 'Text',
                secondary: 'Hover', focus: 'Fokus', subtle: 'Podklad', border: 'Okraj'
            }).map(([name,label]) => `<div class="demo-row"><span class="swatch" style="background:var(--page-${name})"></span>${label} <code>--page-${name}</code></div>`).join('')}</div>
            <p>Prejdite myšou po tlačidle alebo použite kláves Tab. Téma IDSK pridáva sivý obrys pri prechode myšou a oranžový obrys pri ovládaní klávesnicou.</p>
            <div><wje-button color="primary" href="#idsk-1-03">Vyskúšať tlačidlá</wje-button></div>
            <h2>Mriežka, medzery a tiene</h2>
            <p>Šírka obsahu je najviac 1 120 px. Rázcestníky oddeľuje 20 px, sekcie na veľkej obrazovke majú odsadenie 40 px. Tieň používa hlavička aj otvorené menu.</p>
            <div class="demo-row"><a href="#idsk-2-14">Rázcestníková mriežka</a><a href="#idsk-1-01">Hlavička</a></div>
            <h2>Identita mesta a ikony</h2>
            <p>Lipový Brod má vlastný názov a symbol radnice. V ukážke používame ikony WJ Elements. Oficiálne logá a pôvodnú sadu ikon nájdete v <a href="https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0">knižnici IDSK 3.2.0</a>.</p>
            <div class="demo-grid city-icons">${[...new Set(['building-bank','menu-2','search','arrow-left','arrow-right','arrow-up','check','x','info-circle','alert-triangle','circle-check','circle-x','file','plus','trash','edit',...Array.from(document.querySelectorAll('#sluzby wje-icon'), i => i.getAttribute('name'))])].map(name => `<span class="demo-row"><wje-icon name="${name}"></wje-icon>${name}</span>`).join('')}</div>
        </div>`
    };

    const overview = key === 'katalog';
    const differences = key === 'rozdiely';
    const groups = Object.entries(exampleGroups).filter(([id]) => !exampleGroups[key] || key === id);
    const list = groups.map(([id, group]) => {
        const codes = exampleCodes.filter(code => groupFor(code) === id && (!differences || idskPages[code]?.gap));
        if (!codes.length) return '';
        return `<section class="catalog-list">
            ${key !== id ? `<h2><a href="#${id}">${group.name}</a></h2>` : ''}
            <ul>${codes.map(code => {
                const page = idskPages[code];
                return `<li><a href="${exampleLink(code)}"><span>${code}</span>${exampleNames[code]}</a>
                    ${code === '3.04' ? '<a href="#idsk-3-04-sluzba">Chyba 404 v službe</a>' : ''}
                    ${differences ? `<p>${page.gap}</p>` : ''}
                </li>`;
            }).join('')}</ul></section>`;
    }).join('');
    return {
        html: `<div class="demo-stack">
            ${overview ? `<p class="lead">Preskúmajte 10 šablón, 16 vzorov a 32 komponentov na príklade fiktívneho mesta Lipový Brod. Číslovanie zodpovedá knižnici IDSK 3.2.0.</p>
                <div class="demo-grid catalog-start">${[
                    ['3.09', 'building-bank', 'Mestský portál', 'Otvoriť domovskú stránku mesta'],
                    ['3.06', 'calendar', 'Rezervácia návštevy', 'Prejsť formulár až po potvrdenie'],
                    ['3.04', 'file-search', 'Chyba 404', 'Porovnať portál a službu']
                ].map(([code,icon,name,caption]) => `<a href="${exampleLink(code)}"><wje-card><wje-card-content>
                    <wje-icon name="${icon}"></wje-icon><h3>${name}</h3><p>${caption}</p>
                </wje-card-content></wje-card></a>`).join('')}</div>` : ''}
            ${key === 'sablony' || overview ? `<div class="demo-row"><a href="#domov">Úvod so službami</a><a href="#matrika">Podstránka služby</a><a href="#podnet">Podnet s prílohou</a><a href="#podnety">Zoznam podnetov</a></div>` : ''}
            ${differences ? `<p>Všetky uvedené príklady sa dajú otvoriť. Tu sú konkrétne rozdiely, ktoré zostali po vyskladaní prvkov WJ Elements 0.13.1 a použití verejných štýlov. Zoznam nie je auditom prístupnosti.</p>` : `
                ${exampleGroups[key] ? `<p class="lead">${exampleGroups[key].description}</p>` : ''}
                <div class="demo-row catalog-tools"><wje-input variant="standard" label="Vyhľadať ukážku" placeholder="Napríklad akordeón alebo 1.12" autocomplete="off"></wje-input>
                <a href="#styly">Štýly a ikony</a><a href="#rozdiely">Rozdiely oproti IDSK</a></div>
                <p role="status" hidden></p>`}
            ${list}
            ${overview ? '<div class="demo-row"><a href="https://github.com/lencys/wj-elements-idsk">Zdrojový kód ukážky</a><a href="https://github.com/lencys/wj-elements-idsk/archive/refs/heads/main.zip">Stiahnuť ZIP</a><a href="https://elements.webjet.sk/">WJ Elements</a></div>' : ''}
            ${differences ? `<section class="demo-stack statement">
                <h2>Čo sa podarilo vyskladať</h2>
                <p><a href="#idsk-1-10"><code>idsk-error-summary</code></a> prepojí chyby s poľami. <a href="#idsk-3-02"><code>idsk-title-fields</code></a> pridáva a odoberá riadky s titulmi pred menom a za ním.</p>
                <p><a href="#idsk-1-13">Omrvinková navigácia</a> v téme IDSK zalamuje dlhé názvy aj na mobile.</p>
                <p><a href="#idsk-1-14">Informačná lišta</a> používa trvalo otvorený <code>wje-toast</code>. <a href="#idsk-1-15">Spätná väzba</a> spája tlačidlá a textové pole v prvku <code>idsk-feedback-bar</code>. <a href="#idsk-1-26">Krokovník</a> spája ukazovateľ priebehu s akordeónom.</p>
                <p><a href="#idsk-1-24">Dialóg</a> používa slovenské tlačidlo v slote hlavičky. <a href="#idsk-1-20">Vysvetlivka</a> a <a href="#idsk-1-23">záložky</a> dopĺňajú obsluhu klávesnice cez udalosti.</p>
                <p><a href="#idsk-1-28">Tabuľka</a> používa sémantické HTML s hlavičkami stĺpcov a riadkov. Rozloženie zabezpečuje CSS. Štátny znak a logo v päte pochádzajú z predlohy IDSK. Ide o neoficiálnu ukážku.</p>
            </section>` : ''}
        </div>`,
        setup(root) {
            const field = root.querySelector('wje-input');
            if (!field) return;
            field.addEventListener('wje-input:input', () => {
                const query = normalize(field.value.trim());
                let count = 0;
                for (const section of root.querySelectorAll('.catalog-list')) {
                    for (const item of section.querySelectorAll('li')) {
                        item.hidden = !normalize(item.textContent).includes(query);
                        if (!item.hidden) count++;
                    }
                    section.hidden = !section.querySelector('li:not([hidden])');
                }
                const result = root.querySelector('[role="status"]');
                result.hidden = !query;
                result.textContent = count ? 'Počet nájdených ukážok: ' + count : 'Žiadna zhoda. Zadajte iný názov alebo číslo.';
            });
        }
    };
}

function showExample(key) {
    const code = exampleCodes.find(item => exampleLink(item) === '#' + key);
    const group = code ? groupFor(code) : key;
    const name = exampleNames[code] || indexNames[key] || exampleGroups[key].name;
    const page = code ? idskPages[code] : catalogPage(key);
    const title = page.title || name;
    const template = code && (group === 'sablony' || code === '2.01');
    const crumbs = [{ id: 'domov', label: 'Domov', href: '#domov' }];
    if (!Object.hasOwn(footerPages, key) && key !== 'katalog') crumbs.push({ id: 'katalog', label: indexNames.katalog, href: '#katalog' });
    if (code) crumbs.push({ id: group, label: exampleGroups[group].name, href: '#' + group });
    crumbs.push({ id: key, label: name });

    exampleView.classList.toggle('template', Boolean(template));
    exampleView.dataset.page = code || key;
    exampleView.innerHTML = `
        ${page.full ? '' : `<div class="wrap example-heading">
            <wje-breadcrumbs aria-label="Poloha na stránke"></wje-breadcrumbs>
            <h1 tabindex="-1">${title}</h1>
        </div>`}
        <div id="example-body" class="${page.full ? '' : 'wrap'}">${typeof page.html === 'function' ? page.html() : page.html}</div>`;
    const notes = document.querySelector('#example-notes');
    if (notes && code) {
        const next = exampleCodes[exampleCodes.indexOf(code) + 1];
        notes.innerHTML = `
            <strong>${code} · ${name}</strong>
            ${page.uses ? `<span>${page.uses}</span>` : ''}
            ${page.gap ? `<span>${page.gap} <a href="#rozdiely">Všetky rozdiely</a></span>` : ''}
            <a href="#${group}">${exampleGroups[group].name}</a>
            ${next && groupFor(next) === group ? `<a href="${exampleLink(next)}">Ďalej · ${exampleNames[next]}</a>` : '<a href="#katalog">Všetky ukážky</a>'}`;
        notes.hidden = false;
    }
    const breadcrumb = exampleView.querySelector('.example-heading wje-breadcrumbs');
    if (breadcrumb) setTrail(breadcrumb, crumbs);
    page.setup?.(exampleView.querySelector('#example-body'));
    document.title = title + ' | Lipový Brod | Ukážka WJ Elements';
    exampleView.querySelector('h1')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
}
