// The last section keeps the town's icon gallery alongside the six token groups.
const styleSections = [
    {
        id: 'okraje', title: 'Okraje', icon: 'box-align-top',
        summary: 'Hrúbka, štýl a zaoblenie rohov.',
        description: 'Textové polia majú tmavší okraj a menej zaoblené rohy ako karty služieb.',
        rows: [
            ['--wje-input-border-style', 'input-line', 'Štýl čiary okolo textového poľa.'],
            ['--wje-input-border-width', 'input-line', 'Hrúbka okraja textového poľa.'],
            ['--wje-input-border-color', 'color', 'Farba okraja textového poľa.'],
            ['--wje-input-border-radius', 'input-radius', 'Zaoblenie rohov textového poľa.'],
            ['--wje-card-border-style', 'card-line', 'Štýl čiary okolo karty služby.'],
            ['--wje-card-border-width', 'card-line', 'Hrúbka okraja karty služby.'],
            ['--wje-card-border-color', 'color', 'Farba okraja karty služby.'],
            ['--wje-card-border-radius', 'card-radius', 'Zaoblenie rohov karty služby.']
        ],
        links: '<a href="#idsk-1-05">Textové pole</a><a href="#idsk-1-17">Kartička</a>'
    },
    {
        id: 'farby', title: 'Farby', icon: 'brush',
        summary: 'Farebné stupnice a ich použitie.',
        description: 'Stupnice vychádzajú z farieb IDSK 3.2.0. Chýbajúce odtiene sme dopočítali v priestore OKLab. Pri každej vzorke vidíte názov tokenu WJ Elements a jeho hodnotu z témy light.css.',
        rows: [
            ['--wje-color-primary-11', 'color', 'Pozadie hornej lišty mesta.'],
            ['--wje-color-primary-10', 'color', 'Odkazy a ikony služieb.'],
            ['--wje-color-primary-9', 'color', 'Pozadie primárneho tlačidla.'],
            ['--wje-color-primary-2', 'color', 'Aktívna položka v bočnom menu.'],
            ['--wje-color-contrast-11', 'color', 'Nadpisy a bežný text.'],
            ['--wje-color-contrast-9', 'color', 'Okraje formulárových polí.'],
            ['--wje-color-contrast-7', 'color', 'Doplnkový text a obrys po prejdení myšou.'],
            ['--wje-color-contrast-5', 'color', 'Oddeľovacie čiary a okraje kariet.'],
            ['--wje-color-contrast-2', 'color', 'Pozadie päty a hlavičky tabuľky.'],
            ['--wje-card-background', 'color', 'Pozadie karty služby.'],
            ['--wje-color-success-9', 'color', 'Potvrdenie úspešnej akcie.'],
            ['--wje-color-warning-9', 'color', 'Upozornenie v informačnej lište.'],
            ['--wje-color-danger-9', 'color', 'Chyby a povinné údaje.'],
            ['--wje-color-warning-8', 'color', 'Zvýraznenie pri ovládaní klávesnicou.'],
            ['--wje-input-focus-outline', 'ring', 'Obrys vybraného textového poľa.']
        ],
        links: '<wje-button color="primary" href="#idsk-1-03">Vyskúšať tlačidlá</wje-button>'
    },
    {
        id: 'tiene', title: 'Tiene', icon: 'layout-dashboard',
        summary: 'Hlavička, menu a karty služieb.',
        description: 'Tieň oddeľuje hlavičku a otvorené menu od obsahu stránky. Karty služieb majú v základnom stave iba okraj.',
        rows: [
            ['--wje-shadow-x-large', 'shadow', 'Hlavička mestského portálu.'],
            ['--wje-menu-shadow', 'shadow', 'Rozbalené menu v hlavnej navigácii.', '#nav wje-menu[slot]'],
            ['--wje-card-shadow', 'shadow', 'Karta služby pred prejdením myšou.']
        ],
        links: '<a href="#idsk-1-01">Hlavička</a>'
    },
    {
        id: 'rozostupy', title: 'Rozostupy', icon: 'adjustments-horizontal',
        summary: 'Odsadenie sekcií, kariet a polí.',
        description: 'Šírka obsahu je teraz <strong data-content-width></strong>. Medzi kartami služieb je medzera <strong data-service-gap></strong>. Modré pruhy ukazujú skutočnú veľkosť odsadenia.',
        rows: [
            ['--wje-spacing-2x-small', 'space', 'Zvislé odsadenie malého tlačidla.'],
            ['--wje-spacing-x-small', 'space', 'Zvislé odsadenie stredného tlačidla.'],
            ['--wje-spacing-small', 'space', 'Zvislé odsadenie veľkého tlačidla.'],
            ['--wje-input-padding-inline', 'space', 'Vzdialenosť textu od okraja poľa.'],
            ['--wje-spacing-large', 'space', 'Medzera medzi kartami služieb.'],
            ['--wje-card-content-padding', 'space', 'Vnútorné odsadenie karty.'],
            ['--wje-spacing-2x-large', 'space', 'Odsadenie nad a pod obsahom sekcie.'],
            ['--wje-spacing-3x-large', 'space', 'Odsadenie úvodnej sekcie portálu.']
        ],
        links: '<a href="#idsk-2-14">Rázcestníková mriežka</a>'
    },
    {
        id: 'prechody', title: 'Prechody', icon: 'bounce-right',
        summary: 'Zmena vzhľadu pri interakcii.',
        description: 'Prejdite myšou na tlačidlo alebo ho vyberte klávesom Tab. Šípka sa posunie za rovnaký čas, za aký sa zmení farba okraja pri nahrávaní súboru.',
        rows: [
            ['--wje-transition-fast', 'transition', 'Rýchly prechod pri zmene farby okraja.']
        ]
    },
    {
        id: 'typografia', title: 'Typografia', icon: 'circle-letter-a',
        summary: 'Písmo, veľkosti a riadkovanie.',
        description: 'Písmo Source Sans 3 je súčasťou šablóny. Veľkosť textu a výška riadka sa prispôsobujú šírke obrazovky.',
        rows: [
            ['--wje-font-family', 'family', 'Písmo mestského portálu.'],
            ['--wje-breadcrumb-font-size', 'size', 'Omrvinková navigácia.'],
            ['--wje-font-size', 'size', 'Bežný text.'],
            ['--wje-select-font-size', 'size', 'Hodnota a zástupný text rozbaľovacieho zoznamu.'],
            ['--wje-line-height-normal', 'line', 'Výška riadka bežného textu.'],
            ['--wje-font-size-x-large', 'size', 'Veľkosť nadpisu v akordeóne.'],
            ['--wje-line-height-loose', 'line', 'Výška riadka nadpisu v akordeóne.'],
            ['--wje-button-font-weight', 'weight', 'Hrúbka písma na tlačidle.', '#example wje-button[href="#idsk-1-03"]']
        ],
        links: '<a href="#hodiny">Úradné hodiny mestského úradu</a>'
    },
    {
        id: 'ikony', title: 'Ikony',
        description: 'Portál používa ikony WJ Elements. Oficiálne logá a pôvodné ikony nájdete v <a href="https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0">knižnici IDSK 3.2.0</a>.'
    }
];

const colorScales = [
    ['Primary', 'Odkazy, tlačidlá a navigácia'],
    ['Complete', 'Doplnková modrá s tmavším základom'],
    ['Success', 'Úspešné dokončenie a potvrdenie'],
    ['Warning', 'Upozornenia a zvýraznenie pri ovládaní klávesnicou'],
    ['Danger', 'Chyby a mazanie'],
    ['Info', 'Sivá s prímesou modrej pre informačné prvky'],
    ['Contrast', 'Text, okraje a pozadia']
];

function colorPalettes() {
    const theme = getComputedStyle(document.documentElement);
    return colorScales.map(([name, description]) => {
        const family = name.toLowerCase();
        const first = family === 'contrast' ? 0 : 1;
        const swatches = [];
        for (let shade = first; shade <= 11; shade++) {
            const token = `--wje-color-${family}-${shade}`;
            const value = theme.getPropertyValue(token).trim();
            swatches.push(`<li>
                <span aria-hidden="true" style="background-color: var(${token})"></span>
                <code>${token}</code>
                <span>${value}</span>
            </li>`);
        }
        return `<div class="color-scale">
            <h3 id="palette-${family}">${name}</h3>
            <p>${description}</p>
            <ul aria-labelledby="palette-${family}">${swatches.join('')}</ul>
        </div>`;
    }).join('');
}

function styleTable(section) {
    const samples = { family: 'Lipový Brod', size: 'Úrad', line: 'Lipový<br>Brod', weight: 'Odoslať' };
    return `<table class="token-table" aria-labelledby="styly-${section.id}">
        <thead><tr><th scope="col">Token</th><th scope="col">Hodnota</th><th scope="col">Ukážka</th><th scope="col">Popis</th></tr></thead>
        <tbody>${section.rows.map(([name, type, description, scope]) => `
            <tr${scope ? ` data-scope='${scope}'` : ''}>
                <th scope="row"><code>${name}</code></th>
                <td><code></code></td>
                <td>${type === 'transition'
                    ? '<wje-button fill="link" color="primary" data-preview="transition" href="#idsk-1-11">Súbor<wje-icon slot="end" name="arrow-right" aria-hidden="true"></wje-icon></wje-button>'
                    : `<span aria-hidden="true" data-preview="${type}">${samples[type] || ''}</span>`}</td>
                <td>${description}</td>
            </tr>`).join('')}</tbody>
    </table>`;
}

function cityIcons() {
    const names = new Set(['building-bank', 'menu-2', 'search', 'arrow-left', 'arrow-right', 'arrow-up',
        'check', 'x', 'info-circle', 'alert-triangle', 'circle-check', 'circle-x', 'file', 'paperclip', 'chevron-down', 'plus', 'trash', 'edit']);
    for (const icon of document.querySelectorAll('#sluzby wje-icon')) names.add(icon.getAttribute('name'));
    return `<ul class="city-icons">${[...names].map(name => `
        <li><wje-icon name="${name}" aria-hidden="true"></wje-icon><code>${name}</code></li>`).join('')}</ul>`;
}

const previewProperties = {
    color: 'backgroundColor', 'input-radius': 'borderRadius', 'card-radius': 'borderRadius',
    ring: 'outline', shadow: 'boxShadow', space: 'width',
    family: 'fontFamily', size: 'fontSize', weight: 'fontWeight', line: 'lineHeight'
};

// Read component overrides on the actual host, including the menu's shadow.
function updateStyleValues() {
    const theme = getComputedStyle(document.documentElement);
    const rem = parseFloat(theme.fontSize);
    const width = exampleView.querySelector('#example-body').clientWidth;
    const gap = getComputedStyle(document.querySelector('#sluzby .services')).columnGap;
    const rows = [...exampleView.querySelectorAll('.token-table tbody tr')];
    const values = rows.map(row => {
        const scope = row.dataset.scope && document.querySelector(row.dataset.scope);
        const style = scope ? getComputedStyle(scope) : theme;
        return style.getPropertyValue(row.querySelector('th code').textContent).trim();
    });
    exampleView.querySelector('[data-content-width]').textContent = width.toLocaleString('sk-SK') + ' px';
    exampleView.querySelector('[data-service-gap]').textContent = gap.replace('px', ' px');
    rows.forEach((row, i) => {
        const value = values[i];
        const text = value.endsWith('rem') ? `${value} (${parseFloat(value) * rem}px)` : value;
        const cell = row.querySelector('td code');
        if (cell.textContent === text) return;
        cell.textContent = text;
        const preview = row.querySelector('[data-preview]');
        const property = previewProperties[preview.dataset.preview];
        if (property) preview.style[property] = value;
    });
}

window.addEventListener('resize', () => {
    if (!exampleView.hidden && exampleView.dataset.page === 'styly') updateStyleValues();
});

function styleGuide() {
    return {
        html: `<div class="demo-stack">
            <p>Portál Lipový Brod používa dizajnové tokeny a <a href="#styly-ikony">ikony WJ Elements</a>. V tabuľkách vidíte hodnoty témy IDSK pri aktuálnej šírke obrazovky.</p>
            <nav class="demo-grid catalog-start" aria-label="Sekcie dizajnových tokenov">
                ${styleSections.filter(section => section.icon).map(section => `<a href="#styly-${section.id}">
                    <wje-card><wje-card-content>
                        <wje-avatar aria-hidden="true"><wje-icon slot="icon" name="${section.icon}"></wje-icon></wje-avatar>
                        <wje-card-title>${section.title}</wje-card-title>
                        <p>${section.summary}</p>
                    </wje-card-content></wje-card>
                </a>`).join('')}
            </nav>
            ${styleSections.map(section => `<section class="demo-stack">
                <h2 id="styly-${section.id}" tabindex="-1">${section.title}</h2>
                <p>${section.description}</p>
                ${section.id === 'farby' ? colorPalettes() + '<h3>Použitie farieb na portáli</h3>' : ''}
                ${section.rows ? styleTable(section) : cityIcons()}
                ${section.links ? `<div class="demo-row">${section.links}</div>` : ''}
            </section>`).join('')}
        </div>`,
        setup: updateStyleValues
    };
}
