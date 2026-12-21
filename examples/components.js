(() => {
    const services = [
        ['pobyt', 'Trvalý pobyt', 'Prihlásenie na novú adresu a potvrdenie o pobyte.', 'home'],
        ['parkovanie', 'Parkovanie', 'Rezidentská karta a parkovanie pre návštevy.', 'car'],
        ['odpad', 'Odvoz odpadu', 'Termíny zberu, výmena nádoby a triedenie odpadu.', 'trash'],
        ['matrika', 'Matrika', 'Rodné listy, sobáše a zmeny priezviska.', 'file-certificate'],
        ['dane', 'Miestne dane', 'Priznanie k dani z nehnuteľnosti a daň za psa.'],
        ['stavby', 'Stavby a úpravy', 'Ako ohlásiť drobnú stavbu a kde sa poradiť o úprave domu.'],
        ['skolky', 'Materské školy', 'Zápis dieťaťa a výber materskej školy.'],
        ['pomoc', 'Pomoc seniorom', 'Opatrovanie v domácnosti a dovoz obedov.'],
        ['podnety', 'Podnety obyvateľov', 'Nahlásené poruchy a postup ich riešenia.']
    ];
    const hours = [
        ['Pondelok', '8.00 – 15.00'], ['Utorok', '8.00 – 15.00'], ['Streda', '8.00 – 17.00'],
        ['Štvrtok', 'Nestránkový deň'], ['Piatok', '8.00 – 12.00']
    ];
    const visits = [
        ['Pred návštevou', 'Vyberte si službu a pozrite si zoznam dokladov. Na bežné vybavenie si nemusíte rezervovať termín.', 'sluzby', 'Vybrať službu'],
        ['Kedy prísť', 'V stredu je úrad otvorený až do 17.00. Vo štvrtok je nestránkový deň.', 'hodiny', 'Úradné hodiny'],
        ['Ako sa k nám dostanete', 'Radnicu nájdete na Lipovom námestí 1. Bezbariérový vchod je zo strany parku. Informačný pult je na prízemí oproti hlavnému vchodu.', 'kontakt', 'Kontakt na úrad']
    ];
    const serviceList = items => items.map(([id, title, text]) => `
        <article>
            <h3><a href="#${id}">${title}</a></h3>
            <p>${text}</p>
        </article>`).join('');

    const mandatoryLegend = '<p class="required-legend" aria-hidden="true">Povinné polia sú označené hviezdičkou (<span>*</span>).</p>';

    function newsCard(id, title, text, image, alt, date, tag) {
        const published = new Date(date).toLocaleDateString('sk-SK', { timeZone: 'UTC' });
        return `
            <a href="#${id}">
                <wje-card>
                    <wje-img src="./assets/${image}" alt="${alt}" no-lazy></wje-img>
                    <wje-card-content>
                        <h3>${title}</h3>
                        <p>${text}</p>
                        <div class="demo-row"><wje-badge color="primary">${tag}</wje-badge><wje-badge color="success">Oznam</wje-badge></div>
                        <time datetime="${date}">${published}</time>
                    </wje-card-content>
                </wje-card>
            </a>`;
    }

    function signpost(href, title, text, icon) {
        const external = href.startsWith('https:');
        return `
            <a href="${href}" ${external ? 'target="_blank" rel="noopener" aria-label="'+title+' (otvorí sa v novom okne)"' : ''}>
                <wje-card>
                    <wje-card-content>
                        ${icon ? `<wje-icon aria-hidden="true" name="${icon}"></wje-icon>` : ''}
                        <h3>${title}</h3>
                        <wje-icon aria-hidden="true" name="${external ? 'external-link' : 'arrow-right'}"></wje-icon>
                        <p>${text}</p>
                    </wje-card-content>
                </wje-card>
            </a>`;
    }

    window.idskCards = { newsCard, signpost };

    const topics = [
        ['Bývanie', 'blue'], ['Doprava', 'white'], ['Odpad', 'green'], ['Rodina', 'orange'],
        ['Dane', 'red'], ['Výstavba', 'pink'], ['Školstvo', 'purple'], ['Seniori', 'teal'], ['Podnety', 'olive'], ['Archív', 'disabled']
    ];

    const reportSteps = [
        ['Miesto podnetu', 'Ulica a číslo domu'], ['Predmet podnetu', 'Čo sa stalo?'],
        ['Opis situácie', 'Podrobnosti'], ['Čas zistenia', 'Kedy ste si problém všimli?'],
        ['Kontakt', 'E-mail alebo telefón']
    ];

    window.idskSteps = function (number, links, expanded = false, completed) {
        return `
            <wje-accordion class="city-steps">
                <wje-accordion-item ${expanded ? 'class="expanded"' : ''}>
                    <span slot="headline">
                        <wje-icon name="chevron-down" aria-hidden="true"></wje-icon>
                        <span>Krok ${number}/${links.length}</span>
                        <wje-progress-bar aria-label="Priebeh formulára" stroke="10" linecap="round" progress="${Math.round(100 * number / links.length)}"></wje-progress-bar>
                    </span>
                    <nav slot="content" aria-label="Kroky formulára">
                        <strong>Prejsť na krok:</strong>
                        <ol>
                            ${links.map(([href, label], index) => {
                                const last = index === links.length - 1;
                                const done = completed ? completed[index] : index + 1 < number;
                                const mark = last ? 'list-details' : done ? 'check' : '';
                                return `<li>
                                    <a href="${href}" ${index + 1 === number ? 'aria-current="step"' : ''}>
                                        <span aria-hidden="true">${mark ? `<wje-icon name="${mark}"></wje-icon>` : index + 1}</span>
                                        ${label}
                                    </a>
                                </li>`;
                            }).join('')}
                        </ol>
                    </nav>
                </wje-accordion-item>
            </wje-accordion>`;
    };

    const chapterLinks = `<ul>${visits.map(([title], index) => `<li><a href="#visit-${index}">${title}</a></li>`).join('')}</ul>`;

    Object.assign(window.idskPages, {
        '1.17': {
            uses: 'wje-card, wje-card-content, wje-img, wje-badge',
            html: `
                <div class="demo-stack news-cards">
                    <div class="demo-grid">
                        ${newsCard('parkovanie', 'Parkovanie pri parku', 'Ktorú kartu potrebujete, ak bývate v centre alebo ste prišli na návštevu?', 'park.svg', 'Mestský park pri vode', '2026-04-15', 'Doprava')}
                        ${newsCard('hodiny', 'Na úrad aj po práci', 'V stredu môžete v klientskom centre vybaviť doklady až do piatej popoludní.', 'radnica.svg', 'Radnica v Lipovom Brode', '2026-04-10', 'Služby')}
                    </div>
                    ${newsCard('podnety', 'Čo sa v meste zmenilo', 'Pozrite si, ktoré podnety obyvatelia nahlásili a kde už mesto opravilo chodník alebo verejné osvetlenie.', 'lipovy-brod.webp', 'Most a námestie v Lipovom Brode', '2026-04-02', 'Podnety')}
                </div>`
        },
        '1.18': {
            uses: 'wje-card, wje-card-content, wje-icon',
            html: `
                <div class="demo-stack">
                    <div class="services signposts">
                        ${signpost('#pobyt', 'Trvalý pobyt', 'Ako zmeniť adresu a získať potvrdenie o pobyte.', 'home')}
                        ${signpost('https://www.slovensko.sk/', 'Slovensko.sk', 'Prihláste sa do elektronickej schránky na portáli verejnej správy.', 'mail')}
                    </div>
                    <div class="services signposts side-icon">
                        ${signpost('#dane', 'Miestne dane', 'Kedy podať priznanie k dani z nehnuteľnosti.', 'receipt')}
                        ${signpost('https://www.financnasprava.sk/', 'Finančná správa', 'Tlačivá a návody na podanie daňového priznania k dani z príjmov.', 'file-text')}
                    </div>
                    <div class="services signposts">
                        ${signpost('#matrika', 'Matrika', 'Kde požiadať o rodný list a ako si dohodnúť termín sobáša.')}
                        ${signpost('https://www.minv.sk/', 'Ministerstvo vnútra', 'Informácie o dokladoch a evidencii obyvateľov.')}
                    </div>
                </div>`
        },
        '1.19': {
            uses: 'wje-card, wje-card-content, wje-input, wje-button, wje-icon',
            html: `
                <div class="demo-stack">
                    <wje-card class="data-panel">
                        <wje-card-content>
                            <div class="data-row">
                                <div>
                                    <h2><wje-icon name="mail" aria-hidden="true"></wje-icon>Adresa na doručovanie</h2>
                                    <p>Na túto adresu vám príde rozhodnutie.</p>
                                </div>
                                <dl>
                                    <div><dt>Ulica a číslo:</dt><dd>Lipová 12</dd></div>
                                    <div><dt>Obec:</dt><dd>Lipový Brod</dd></div>
                                    <div><dt>PSČ:</dt><dd>900 01</dd></div>
                                </dl>
                                <div class="demo-row">
                                    <wje-button fill="link" color="primary" data-edit>Upraviť</wje-button>
                                    <wje-button fill="link" color="danger" data-remove><wje-icon name="trash" slot="start"></wje-icon>Odstrániť</wje-button>
                                </div>
                            </div>
                            <form class="demo-form" novalidate hidden>
                                <h2>Upraviť adresu</h2>
                                ${mandatoryLegend}
                                <wje-input variant="standard" name="street" label="Ulica a číslo" required></wje-input>
                                <wje-input variant="standard" name="town" label="Obec" required></wje-input>
                                <wje-input variant="standard" name="zip" label="PSČ" required></wje-input>
                                <div class="demo-row">
                                    <wje-button color="primary" type="submit">Uložiť</wje-button>
                                    <wje-button color="primary" fill="outline" type="button" data-cancel>Zrušiť</wje-button>
                                </div>
                                <p role="alert" hidden>Vyplňte ulicu a číslo, obec aj PSČ.</p>
                            </form>
                            <div class="demo-row" hidden>
                                <p>Adresa bola odstránená.</p>
                                <wje-button fill="outline" color="primary" data-undo>Obnoviť adresu</wje-button>
                            </div>
                        </wje-card-content>
                    </wje-card>
                    <wje-card class="data-panel">
                        <wje-card-content>
                            <div class="data-row">
                                <div>
                                    <h2><wje-icon name="file-text" aria-hidden="true"></wje-icon>Údaje o žiadosti</h2>
                                    <p>Tieto údaje prideľuje mestský úrad.</p>
                                </div>
                                <dl>
                                    <div><dt>Číslo žiadosti:</dt><dd>LB-2026-0042</dd></div>
                                    <div><dt>Dátum prijatia:</dt><dd>15. 4. 2026</dd></div>
                                    <div><dt>Stav:</dt><dd>Vybavuje sa</dd></div>
                                </dl>
                            </div>
                        </wje-card-content>
                    </wje-card>
                </div>`,
            setup(root) {
                const form = root.querySelector('form');
                const row = root.querySelector('.data-row');
                const edit = root.querySelector('[data-edit]');
                const undo = root.querySelector('[data-undo]');
                const values = row.querySelectorAll('dd');
                const fields = [...form.querySelectorAll('wje-input')];
                const error = form.querySelector('[role="alert"]');
                function showRow() {
                    form.hidden = undo.parentElement.hidden = true;
                    row.hidden = false;
                    edit.focus();
                }
                edit.addEventListener('click', () => {
                    error.hidden = true;
                    fields.forEach((field, index) => field.value = values[index].textContent);
                    row.hidden = true;
                    form.hidden = false;
                    fields[0].focus();
                });
                form.addEventListener('submit', event => {
                    event.preventDefault();
                    const invalid = fields.find(field => !field.checkValidity() || !field.value.trim());
                    if (invalid) {
                        error.hidden = false;
                        invalid.focus();
                        return;
                    }
                    fields.forEach((field, index) => values[index].textContent = field.value.trim());
                    showRow();
                });
                root.querySelector('[data-cancel]').addEventListener('click', showRow);
                root.querySelector('[data-remove]').addEventListener('click', () => {
                    row.hidden = true;
                    undo.parentElement.hidden = false;
                    undo.focus();
                });
                undo.addEventListener('click', showRow);
            }
        },
        '1.20': {
            uses: 'wje-popup, wje-button, wje-icon',
            gap: 'Bublinu otvára wje-popup cez informačné tlačidlo. Jej šípka má mierne odlišný tvar od predlohy IDSK.',
            html: `
                <div class="demo-stack parking-tips">
                    <h2>Parkovacie karty</h2>
                    <p>Vyberte si kartu podľa toho, kde bývate a pre koho chcete parkovanie vybaviť.</p>
                    ${[
                        ['Rezidentská karta', 'Pre obyvateľov s trvalým pobytom v parkovacej zóne.', 'bottom'],
                        ['Návštevnícka karta', 'Umožní vašej návšteve zaparkovať v zóne pri vašom dome.', 'top'],
                        ['Abonentská karta', 'Pre ľudí, ktorí majú v zóne prevádzku alebo tam pracujú.', 'left'],
                        ['Karta opatrovateľa', 'Pre ľudí, ktorí pravidelne dochádzajú za osobou odkázanou na pomoc.', 'right']
                    ].map(([label, text, placement], index) => `
                        <div>
                            <strong>${label}</strong>
                            <wje-popup manual placement="${placement}" offset="6">
                                <wje-button slot="anchor" fill="link" color="primary" label="Vysvetlenie – ${label}" aria-expanded="false" aria-controls="tip-${index}">
                                    <wje-icon slot="icon-only" name="info-circle" aria-hidden="true"></wje-icon>
                                </wje-button>
                                <span slot="arrow"></span>
                                <p id="tip-${index}" role="tooltip">${text}</p>
                            </wje-popup>
                        </div>`).join('')}
                    <div>
                        <strong>Sezónna karta (pripravujeme)</strong>
                        <wje-button disabled fill="link" color="primary" label="Vysvetlenie k sezónnej karte zatiaľ nie je dostupné">
                            <wje-icon slot="icon-only" name="info-circle" aria-hidden="true"></wje-icon>
                        </wje-button>
                    </div>
                </div>`,
            setup(root) {
                for (const popup of root.querySelectorAll('wje-popup')) {
                    const trigger = popup.querySelector('wje-button');
                    const placement = popup.getAttribute('placement');
                    popup.addEventListener('wje-popup:show', () => {
                        popup.setAttribute('placement', innerWidth < 960 ? 'bottom' : placement);
                        trigger.setAttribute('aria-expanded', 'true');
                    });
                    popup.addEventListener('wje-popup:hide', () => trigger.setAttribute('aria-expanded', 'false'));
                    popup.addEventListener('keydown', event => {
                        if (event.key === 'Escape') popup.hide();
                    });
                    popup.addEventListener('focusout', () => popup.hide());
                }
            }
        },
        '1.21': {
            uses: 'wje-divider, HTML hr',
            html: `
                <div class="demo-stack">
                    <h2>Klientske centrum</h2>
                    <p>Na prízemí si vybavíte zmenu pobytu aj parkovaciu kartu.</p>
                    <hr class="content-rule">
                    <h2>Podateľňa</h2>
                    <p>Písomné žiadosti odovzdajte pri okienku číslo 1. Na požiadanie dostanete potvrdenie o prijatí.</p>
                    <wje-divider aria-hidden="true"></wje-divider>
                    <a href="#kontakt">Adresa mestského úradu</a>
                </div>`
        },
        '1.22': {
            uses: 'wje-input, wje-button, wje-toggle',
            html: `
                <div class="demo-stack">
                    <wje-toggle color="primary">Slovné označenie povinných polí</wje-toggle>
                    <form class="demo-form" novalidate>
                        <h2>Kontakt k podnetu</h2>
                        ${mandatoryLegend}
                        <wje-input variant="standard" name="email" type="email" label="E-mail" required
                            message-valuemissing="Zadajte e-mail." message-typemismatch="Zadajte platnú e-mailovú adresu."></wje-input>
                        <wje-input variant="standard" name="phone" type="tel" label="Telefón (nepovinné)"></wje-input>
                        <h3>Miesto podania</h3>
                        <wje-input variant="standard" name="town" label="Mesto" value="Lipový Brod" required disabled></wje-input>
                        <wje-input variant="standard" name="district" label="Mestská časť (nepovinné)" value="Centrum" disabled></wje-input>
                        <div><wje-button type="submit" color="primary">Skontrolovať údaje</wje-button></div>
                        <p role="status"></p>
                    </form>
                </div>`,
            setup(root) {
                const status = root.querySelector('[role="status"]');
                const form = root.querySelector('form');
                const email = form.querySelector('[name="email"]');
                const required = [...form.querySelectorAll('wje-input[required]')];
                const toggle = root.querySelector('wje-toggle');
                toggle.addEventListener('wje-toggle:change', () => {
                    form.querySelector('.required-legend').hidden = toggle.checked;
                    for (const field of required) {
                        field.classList.toggle('required-text', toggle.checked);
                        const label = field === email ? 'E-mail' : 'Mesto';
                        field.label = toggle.checked ? label + ' (povinné)' : label;
                    }
                });
                form.addEventListener('input', () => status.textContent = '');
                form.addEventListener('submit', event => {
                    event.preventDefault();
                    if (!email.checkValidity() || !email.value.trim()) {
                        status.textContent = email.validationMessage || 'Zadajte platnú e-mailovú adresu.';
                        email.focus();
                        return;
                    }
                    status.textContent = 'Povinné pole je vyplnené. Údaje sa nikam neposlali.';
                });
            }
        },
        '1.23': {
            uses: 'wje-tab-group, wje-tab, wje-tab-panel',
            gap: 'Pri nedostatku miesta WJ presunie ďalšie záložky do menu s tromi bodkami. IDSK má rozbaľovaciu záložku s názvom a šípkou.',
            html: `
                <div class="demo-stack">
                    <h2>Klientske centrum</h2>
                    <wje-tab-group variant="top" aria-label="Informácie o klientskom centre">
                        <wje-tab slot="nav" panel="visit" active>Adresa</wje-tab>
                        <wje-tab slot="nav" panel="times">Úradné hodiny</wje-tab>
                        <wje-tab slot="nav" panel="agenda">Služby</wje-tab>
                        <wje-tab slot="nav" panel="access">Bezbariérový prístup</wje-tab>
                        <wje-tab slot="nav" panel="booking" disabled>Rezervácie (pripravujeme)</wje-tab>
                        <wje-tab-panel name="visit">
                            <p><strong>Mestský úrad Lipový Brod</strong><br>Lipové námestie 1<br>Bezbariérový vstup je z parku.</p>
                        </wje-tab-panel>
                        <wje-tab-panel name="times"><dl>${hours.map(([day, time]) => `<dt>${day}</dt><dd>${time}</dd>`).join('')}</dl></wje-tab-panel>
                        <wje-tab-panel name="agenda"><div class="demo-stack">${serviceList(services.slice(0, 3))}</div></wje-tab-panel>
                        <wje-tab-panel name="access"><p>Od parkoviska pri parku vedie k vchodu rampa. Informačný pult aj podateľňa sú na prízemí.</p></wje-tab-panel>
                        <wje-tab-panel name="booking"><p>Online rezervácie zatiaľ nie sú dostupné.</p></wje-tab-panel>
                    </wje-tab-group>
                </div>`,
            setup(root) {
                const group = root.querySelector('wje-tab-group');
                const tabs = [...group.querySelectorAll('wje-tab')];
                // The page route already occupies the URL fragment.
                tabs.forEach(tab => {
                    tab.addEventListener('click', event => event.preventDefault());
                    tab.addEventListener('keydown', event => {
                        if (tab.hasAttribute('disabled')) return;
                        const visible = tabs.filter(item => item.slot === tab.slot && !item.hasAttribute('disabled'));
                        const index = visible.indexOf(tab);
                        const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: visible.length - 1 };
                        if (event.key === ' ') {
                            event.preventDefault();
                            tab.click();
                        }
                        if (!Object.hasOwn(keys, event.key)) return;
                        event.preventDefault();
                        const next = visible[(keys[event.key] + visible.length) % visible.length];
                        group.setActiveTab(next.panel);
                        next.tabIndex = -1;
                        next.focus();
                    });
                });
            }
        },
        '1.24': {
            uses: 'wje-dialog, wje-input, wje-button, wje-icon',
            html: `
                <div class="demo-stack">
                    <h2>Kontakt na žiadateľa</h2>
                    <p role="status">Zadajte, kam vám má úrad poslať odpoveď.</p>
                    <div class="demo-row">
                        <wje-button color="primary" dialog="contact-short">Zadať e-mail</wje-button>
                        <wje-button color="primary" fill="outline" dialog="contact-full">Doplniť aj adresu</wje-button>
                    </div>
                    ${['short', 'full'].map(mode => `
                        <wje-dialog trigger="contact-${mode}" headline="Kontakt na žiadateľa" close-hidden>
                            <div slot="header" class="modal-tools">
                                ${mandatoryLegend}
                                <wje-button label="Zavrieť okno" color="primary" fill="link" data-close><wje-icon name="x" slot="icon-only"></wje-icon></wje-button>
                            </div>
                            <form class="demo-form" novalidate>
                                <h2>${mode === 'short' ? 'E-mail na doručovanie' : 'Kontaktné údaje'}</h2>
                                <p>Údaje sa použijú iba v ukážke. Mestu sa nič neodošle.</p>
                                <wje-input variant="standard" name="email" type="email" label="E-mail" required
                                    message-valuemissing="Zadajte e-mail." message-typemismatch="Zadajte platnú e-mailovú adresu."></wje-input>
                                ${mode === 'full' ? `
                                    <wje-input variant="standard" name="phone" label="Telefón (nepovinné)" type="tel"></wje-input>
                                    <h3>Adresa na doručovanie</h3>
                                    <wje-input variant="standard" name="name" label="Meno a priezvisko" required></wje-input>
                                    <wje-input variant="standard" name="street" label="Ulica a číslo" required></wje-input>
                                    <wje-input variant="standard" name="town" label="Obec" required></wje-input>
                                    <wje-input variant="standard" name="zip" label="PSČ" required></wje-input>` : ''}
                            </form>
                            <div slot="footer" class="modal-actions">
                                <wje-button color="primary" fill="link" data-reset>Vymazať</wje-button>
                                <wje-button color="primary" fill="outline" data-close>Zrušiť</wje-button>
                                <wje-button color="primary" data-save disabled><wje-icon slot="start" name="device-floppy"></wje-icon>Uložiť údaje</wje-button>
                            </div>
                        </wje-dialog>`).join('')}
                </div>`,
            setup(root) {
                for (const dialog of root.querySelectorAll('wje-dialog')) {
                    const form = dialog.querySelector('form');
                    const fields = [...form.querySelectorAll('wje-input')];
                    const save = dialog.querySelector('[data-save]');
                    function validate() {
                        save.disabled = fields.some(field => !field.checkValidity() || (field.required && !field.value.trim()));
                    }
                    function submit() {
                        validate();
                        if (save.disabled) return;
                        root.querySelector('[role="status"]').textContent = 'Uložené v ukážke – ' +
                            fields.map(field => field.value.trim()).filter(Boolean).join(', ');
                        dialog.close();
                    }
                    form.addEventListener('input', validate);
                    form.addEventListener('submit', event => {
                        event.preventDefault();
                        submit();
                    });
                    save.addEventListener('click', submit);
                    dialog.querySelector('[data-reset]').addEventListener('click', () => {
                        form.reset();
                        validate();
                        fields[0].focus();
                    });
                    for (const button of dialog.querySelectorAll('[data-close]')) {
                        button.addEventListener('click', () => dialog.close());
                    }
                }
            }
        },
        '1.25': {
            uses: 'wje-button, wje-badge, wje-icon, wje-select, wje-option',
            html: `
                <div class="demo-stack city-tags">
                    <h2>Filtrovať služby podľa témy</h2>
                    <wje-select label="Veľkosť štítkov a odznakov" variant="standard" value="m">
                        <wje-option value="s">Malá (S)</wje-option>
                        <wje-option value="m">Stredná (M)</wje-option>
                        <wje-option value="l">Veľká (L)</wje-option>
                    </wje-select>
                    <div class="demo-row" role="group" aria-label="Témy služieb">
                        ${topics.map(([title, color]) => `
                            <wje-button fill="link" toggle="off" label="${title}" data-tone="${color}" ${color === 'disabled' ? 'disabled' : ''}>
                                <span slot="toggle"><wje-icon name="check"></wje-icon>${title}</span>
                                <span slot="toggle"><wje-icon name="circle"></wje-icon>${title}</span>
                            </wje-button>`).join('')}
                    </div>
                    <div class="demo-row">
                        <p role="status">Zobrazené služby – ${services.length}</p>
                        <wje-badge data-tone="disabled">Archív nedostupný</wje-badge>
                    </div>
                    <div class="demo-stack">
                        ${services.map(([id, title], index) => `
                            <article class="demo-row">
                                <h3><a href="#${id}">${title}</a></h3>
                                <wje-badge data-tone="${topics[index][1]}">${topics[index][0]}</wje-badge>
                            </article>`).join('')}
                    </div>
                </div>`,
            setup(root) {
                const size = root.querySelector('wje-select');
                size.addEventListener('wje-select:change', () => {
                    root.querySelector('.city-tags').dataset.size = size.value[0];
                });
                const filters = [...root.querySelectorAll('wje-button')];
                const rows = [...root.querySelectorAll('article')];
                root.querySelector('[role="group"]').addEventListener('click', () => {
                    const selected = filters.map(button => button.getAttribute('value') === 'on');
                    const active = selected.includes(true);
                    rows.forEach((row, i) => row.hidden = active && !selected[i]);
                    root.querySelector('[role="status"]').textContent = 'Zobrazené služby – ' + rows.filter(row => !row.hidden).length;
                });
            }
        },
        '1.26': {
            uses: 'wje-accordion, wje-accordion-item, wje-progress-bar, wje-icon, wje-input, wje-button',
            html: `
                <div class="demo-stack">
                    <div data-steps></div>
                    <h2 tabindex="-1"></h2>
                    <p>Údaje zostanú iba v tejto ukážke. Medzi krokmi sa môžete voľne presúvať.</p>
                    <div class="demo-form">
                        ${reportSteps.map(([title, label], index) => `
                            <wje-input id="report-step-${index}" variant="standard" label="${label}" hidden></wje-input>`).join('')}
                        <dl id="report-summary" hidden></dl>
                    </div>
                    <div class="demo-row">
                        <wje-button color="primary" fill="outline" data-prev>Späť</wje-button>
                        <wje-button color="primary" data-next>Pokračovať</wje-button>
                    </div>
                </div>`,
            setup(root) {
                const steps = root.querySelector('[data-steps]');
                const heading = root.querySelector('h2');
                const fields = [...root.querySelectorAll('wje-input')];
                const summary = root.querySelector('dl');
                const prev = root.querySelector('[data-prev]');
                const next = root.querySelector('[data-next]');
                const links = reportSteps.map(([title], index) => ['#report-step-' + index, title]);
                links.push(['#report-summary', 'Zhrnutie']);
                let current = 0;

                function show(index, first = false) {
                    current = index;
                    const completed = fields.map(field => !!field.value.trim());
                    steps.innerHTML = window.idskSteps(index + 1, links, first, completed);
                    heading.textContent = links[index][1];
                    fields.forEach((field, i) => field.hidden = i !== index);
                    prev.hidden = index === 0;
                    next.hidden = index === fields.length;
                    summary.hidden = !next.hidden;
                    if (!summary.hidden) {
                        summary.replaceChildren();
                        for (const field of fields) {
                            const term = document.createElement('dt');
                            const value = document.createElement('dd');
                            term.textContent = field.label;
                            value.textContent = field.value.trim() || 'Neuvedené';
                            summary.append(term, value);
                        }
                    }
                    if (!first) heading.focus();
                }
                steps.addEventListener('click', event => {
                    const link = event.target.closest('a');
                    if (!link) return;
                    event.preventDefault();
                    show(links.findIndex(([hash]) => hash === link.hash));
                });
                next.addEventListener('click', () => show(current + 1));
                prev.addEventListener('click', () => show(current - 1));
                show(0, true);
            }
        },
        '1.27': {
            uses: 'HTML a, wje-icon',
            html: `
                <div class="demo-stack city-links">
                    <section>
                        <h2>Pred návštevou úradu</h2>
                        <a href="#hodiny">Úradné hodiny</a>
                        <a href="./assets/radnica.svg" download><wje-icon name="download"></wje-icon>Obrázok radnice (SVG, 8,9 kB)</a>
                    </section>
                    <section>
                        <h2>Správy a vysielanie</h2>
                        <a href="https://www.stvr.sk/televizia/live-1" target="_blank" rel="noopener">
                            <wje-icon name="device-tv"></wje-icon>Jednotka (živý prenos)<wje-icon name="external-link"></wje-icon>
                        </a>
                        <a href="#podnety">Podnety obyvateľov</a>
                    </section>
                    <section>
                        <h2>Na stiahnutie</h2>
                        <a href="./assets/park.svg" target="_blank" rel="noopener">Otvoriť obrázok parku (SVG, 8,6 kB)<wje-icon name="external-link"></wje-icon></a>
                        <a href="./assets/park.svg" download><wje-icon name="download"></wje-icon>Stiahnuť obrázok parku (SVG, 8,6 kB)</a>
                    </section>
                </div>`
        },
        '1.28': {
            uses: 'HTML table, wje-button, wje-icon',
            html: `
                <table class="office-hours">
                    <caption>Úradné hodiny klientského centra</caption>
                    <thead>
                        <tr>
                            ${['Deň', 'Otvorené', 'Do'].map((label, index) => `
                                <th scope="col" ${index === 0 ? 'aria-sort="ascending"' : ''}>
                                    <wje-button fill="link" data-sort="${index}" label="Zoradiť podľa stĺpca ${label}">
                                        ${label}<wje-icon name="caret-down" filled slot="end"></wje-icon>
                                    </wje-button>
                                </th>`).join('')}
                        </tr>
                    </thead>
                    ${hours.map(([day, time], i) => {
                        const [from, to] = time.split(' – ');
                        return `
                            <tbody>
                                <tr>
                                    <th scope="row">${to ? `
                                        <wje-button fill="link" aria-expanded="false" aria-controls="office-day-${i}">
                                            <wje-icon slot="start" name="chevron-down"></wje-icon>${day}
                                        </wje-button>` : day}</th>
                                    ${to ? `<td>${from}</td><td>${to}</td>` : '<td colspan="2">Nestránkový deň</td>'}
                                </tr>
                                ${to ? `<tr id="office-day-${i}" hidden><td colspan="3">
                                    ${['Na ohlasovni si vybavíte zmenu pobytu.', 'Pri okienku číslo 2 vám pomôžu s parkovacou kartou.',
                                        'V stredu vybavíte žiadosť aj po práci, do 17.00.', '', 'V piatok podateľňa preberá žiadosti iba dopoludnia.'][i]}
                                </td></tr>` : ''}
                            </tbody>`;
                    }).join('')}
                </table>`,
            setup(root) {
                const table = root.querySelector('table');
                const rows = [...table.tBodies];
                for (const button of table.querySelectorAll('[data-sort]')) {
                    button.addEventListener('click', () => {
                        const column = Number(button.dataset.sort);
                        const cell = button.closest('th');
                        const ascending = cell.getAttribute('aria-sort') !== 'ascending';
                        for (const header of table.querySelectorAll('thead th')) header.removeAttribute('aria-sort');
                        cell.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
                        function value(index) {
                            if (!column) return index;
                            return Number(hours[index][1].split(' – ')[column - 1]);
                        }
                        const sorted = rows.map((row, i) => ({ row, value: value(i) }));
                        sorted.sort((a, b) => {
                            if (Number.isNaN(a.value)) return 1;
                            if (Number.isNaN(b.value)) return -1;
                            return ascending ? a.value - b.value : b.value - a.value;
                        });
                        table.append(...sorted.map(item => item.row));
                    });
                }
                for (const button of table.querySelectorAll('[aria-controls]')) {
                    const detail = root.querySelector('#' + button.getAttribute('aria-controls'));
                    button.addEventListener('click', () => {
                        detail.hidden = !detail.hidden;
                        button.setAttribute('aria-expanded', String(!detail.hidden));
                    });
                }
            }
        },
        '1.29': {
            uses: 'wje-pagination, wje-input, wje-button, wje-select, wje-option',
            gap: 'WJ používa tlačidlá so symbolmi ‹ a ›. IDSK má šípky ← a →. Pri dlhých zoznamoch sa môže líšiť aj počet viditeľných strán.',
            html: `
                <div class="demo-stack collection-dates">
                    <h2 tabindex="-1">Odvoz odpadu v roku 2027</h2>
                    <p role="status"></p>
                    <ul data-results></ul>
                    <div class="page-controls">
                        <wje-pagination total-items="120" max-pages="4" page-size="10" aria-label="Stránkovanie"></wje-pagination>
                        <form novalidate>
                            <label for="jump-page">Vybrať stranu</label>
                            <wje-input variant="standard" id="jump-page" aria-label="Vybrať stranu" inputmode="numeric" placeholder="Napr. 7">
                                <wje-icon slot="end" name="alert-triangle" filled aria-hidden="true" hidden></wje-icon>
                            </wje-input>
                            <wje-button type="submit" color="primary" fill="outline">Prejsť</wje-button>
                        </form>
                        <div>
                            <label for="collection-count">Zobrazené položky</label>
                            <wje-select variant="standard" id="collection-count" aria-label="Zobrazené položky" value="10">
                                ${[5, 10, 20, 30].map(size => `<wje-option value="${size}">${size}</wje-option>`).join('')}
                            </wje-select>
                        </div>
                    </div>
                    <p role="alert" id="page-error" hidden></p>
                </div>`,
            setup(root) {
                const pager = root.querySelector('wje-pagination');
                const size = root.querySelector('wje-select');
                const input = root.querySelector('wje-input');
                const form = root.querySelector('form');
                const error = root.querySelector('[role="alert"]');
                const dates = new Intl.DateTimeFormat('sk-SK', { dateStyle: 'medium', timeZone: 'UTC' });
                const collections = ['Papier na Lipovej ulici', 'Plasty na Mostnej ulici', 'Sklo na Námestí slobody'];
                const results = root.querySelector('[data-results]');

                function update(focus) {
                    const start = pager.page * pager.pageSize;
                    const count = Math.min(pager.pageSize, pager.totalItems - start);
                    results.innerHTML = Array.from({ length: count }, (_, i) => {
                        const item = start + i;
                        const date = dates.format(Date.UTC(2027, 0, 4 + Math.floor(item / 3) * 7 + item % 3));
                        return `<li><strong>${date}</strong> ${collections[item % 3]}</li>`;
                    }).join('');
                    root.querySelector('[role="status"]').textContent = `Zobrazené termíny ${start + 1} – ${start + count} zo ${pager.totalItems}`;
                    input.value = '';
                    input.removeAttribute('aria-invalid');
                    input.removeAttribute('aria-describedby');
                    input.querySelector('wje-icon').hidden = true;
                    error.hidden = true;
                    if (focus) root.querySelector('h2').focus();
                }
                pager.addEventListener('wje-pagination:page-change', () => update(true));
                input.addEventListener('keydown', event => {
                    if (event.key !== 'Enter' || event.isComposing) return;
                    event.preventDefault();
                    form.requestSubmit();
                });
                form.addEventListener('submit', event => {
                    event.preventDefault();
                    const page = Number(input.value);
                    const last = Math.ceil(pager.totalItems / pager.pageSize);
                    if (!/^\d+$/.test(input.value.trim()) || page < 1 || page > last) {
                        input.setAttribute('aria-invalid', 'true');
                        input.setAttribute('aria-describedby', 'page-error');
                        input.querySelector('wje-icon').hidden = false;
                        error.textContent = `Zadajte číslo strany od 1 do ${last}.`;
                        error.hidden = false;
                        input.focus();
                        return;
                    }
                    pager.page = page - 1;
                    update(true);
                });
                size.addEventListener('wje-select:change', () => {
                    pager.page = 0;
                    pager.pageSize = Number(size.value[0]);
                    update(true);
                });
                update(false);
            }
        },
        '1.30': {
            uses: 'wje-button, wje-icon',
            html: `
                <div class="demo-stack">
                    <h2 tabindex="-1">Služby mesta od A po Z</h2>
                    ${serviceList([...services].sort((a, b) => a[1].localeCompare(b[1], 'sk')))}
                    <wje-button class="top-action" color="primary"><wje-icon name="arrow-up" slot="start"></wje-icon>Späť hore</wje-button>
                </div>`,
            setup(root) {
                root.querySelector('.top-action').addEventListener('click', () => {
                    document.querySelector('#example h1').focus({ preventScroll: true });
                    window.scrollTo(0, 0);
                });
            }
        },
        '1.31': {
            uses: 'HTML a, wje-button',
            html: `
                <div class="demo-stack">
                    <h2>Ako preskočiť navigáciu</h2>
                    <p>Prvý odkaz na stránke sa zobrazí po zameraní klávesnicou. Po stlačení klávesu Enter prejdete priamo na hlavný obsah pod hlavičkou.</p>
                    <div><wje-button color="primary" fill="outline">Zamerať odkaz nad hlavičkou</wje-button></div>
                </div>`,
            setup(root) {
                root.querySelector('wje-button').addEventListener('click', () => {
                    window.scrollTo(0, 0);
                    document.querySelector('.skip').focus({ preventScroll: true });
                });
            }
        },
        '1.32': {
            uses: 'HTML nav, wje-accordion, wje-accordion-item, wje-divider',
            html: `
                <div class="city-contents">
                    <div class="contents-side">
                        <nav aria-label="Obsah stránky">
                            <h2>Obsah stránky</h2>
                            ${chapterLinks}
                        </nav>
                        <wje-accordion>
                            <wje-accordion-item>
                                <span slot="headline"><strong>Obsah stránky</strong><span>${visits[0][0]}</span></span>
                                <wje-icon slot="toggle" aria-hidden="true" name="chevron-down"></wje-icon>
                                <nav slot="content" aria-label="Obsah stránky">${chapterLinks}</nav>
                            </wje-accordion-item>
                        </wje-accordion>
                    </div>
                    <div class="demo-stack">
                        ${visits.map(([title, text, id, label], index) => `
                            <section class="demo-stack">
                                <h2 id="visit-${index}" tabindex="-1">${title}</h2>
                                <p>${text}</p>
                                <a href="#${id}">${label}</a>
                            </section>`).join('<wje-divider></wje-divider>')}
                    </div>
                </div>`,
            setup(root) {
                const side = root.querySelector('.contents-side');
                const item = side.querySelector('wje-accordion-item');
                const headings = [...root.querySelectorAll('section h2')];
                const links = [...side.querySelectorAll('a')];
                const current = item.querySelector('[slot="headline"] span');
                let last = scrollY;
                function mark(heading) {
                    current.textContent = heading.textContent;
                    for (const link of links) {
                        if (link.hash === '#' + heading.id) link.setAttribute('aria-current', 'location');
                        else link.removeAttribute('aria-current');
                    }
                }
                for (const link of links) {
                    link.addEventListener('click', event => {
                        event.preventDefault();
                        item.collapse();
                        const heading = root.querySelector(link.hash);
                        mark(heading);
                        heading.focus({ preventScroll: true });
                        heading.scrollIntoView();
                    });
                }
                function update() {
                    side.classList.toggle('moving-down', scrollY > last);
                    last = scrollY;
                    const selected = headings.filter(heading => heading.getBoundingClientRect().top <= 110).at(-1);
                    if (!headings.includes(document.activeElement)) mark(selected || headings[0]);
                }
                mark(headings[0]);
                window.addEventListener('scroll', update, { passive: true });
                window.addEventListener('hashchange', () => window.removeEventListener('scroll', update), { once: true });
            }
        }
    });
})();
