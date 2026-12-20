(() => {
    const services = [
        ['pobyt', 'Trvalý pobyt', 'Prihlásenie na novú adresu a potvrdenie o pobyte.', 'home'],
        ['parkovanie', 'Parkovanie', 'Rezidentská karta a parkovanie pre návštevy.', 'car'],
        ['odpad', 'Odvoz odpadu', 'Termíny zberu, výmena nádoby a triedenie odpadu.', 'trash'],
        ['matrika', 'Matrika', 'Rodné listy, sobáše a zmeny priezviska.', 'file-certificate'],
        ['dane', 'Miestne dane', 'Priznanie k dani z nehnuteľnosti a daň za psa.'],
        ['stavby', 'Stavby a úpravy', 'Ako ohlásiť drobnú stavbu a kde sa poradiť o úprave domu.'],
        ['skolky', 'Materské školy', 'Zápis dieťaťa a výber materskej školy.'],
        ['pomoc', 'Pomoc seniorom', 'Opatrovanie v domácnosti a dovoz obedov.']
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

    // Keep local jumps inside this example so the main route stays selected.
    function localJumps(root) {
        for (const link of root.querySelectorAll('a[data-jump]')) {
            link.addEventListener('click', event => {
                event.preventDefault();
                const target = root.querySelector(link.hash);
                target.focus({ preventScroll: true });
                target.scrollIntoView();
            });
        }
    }

    Object.assign(window.idskPages, {
        '1.17': {
            uses: 'wje-card, wje-card-content, wje-img',
            html: `
                <wje-card class="office-card">
                    <wje-card-content>
                        <div>
                            <wje-img src="./assets/lipovy-brod.webp" no-lazy alt="Radnica v Lipovom Brode pri kamennom moste"></wje-img>
                            <div class="demo-stack">
                                <h2>Mestský úrad Lipový Brod</h2>
                                <p>Lipové námestie 1<br>Bezbariérový vstup je z parku.</p>
                                <a href="#hodiny">Pozrieť úradné hodiny</a>
                            </div>
                        </div>
                    </wje-card-content>
                </wje-card>`
        },
        '1.18': {
            uses: 'wje-card, wje-card-content, wje-icon',
            html: `
                <div class="services">
                    ${services.slice(0, 4).map(([id, title, text, icon]) => `
                        <a href="#${id}">
                            <wje-card>
                                <wje-card-content>
                                    <div aria-hidden="true"><wje-icon name="${icon}"></wje-icon><wje-icon name="arrow-right"></wje-icon></div>
                                    <h3>${title}</h3>
                                    <p>${text}</p>
                                </wje-card-content>
                            </wje-card>
                        </a>`).join('')}
                </div>`
        },
        '1.19': {
            uses: 'wje-card, wje-card-content, wje-input, wje-button, wje-icon',
            html: `
                <wje-card class="data-panel">
                    <wje-card-content>
                        <div class="demo-stack">
                            <h2>Adresa na doručovanie</h2>
                            <div class="data-row">
                                <dl>
                                    <dt>Ulica a číslo</dt><dd>Lipová 12</dd>
                                    <dt>Obec</dt><dd>Lipový Brod</dd>
                                </dl>
                                <div class="demo-row">
                                    <wje-button fill="link" color="primary" data-edit><wje-icon name="pencil" slot="start"></wje-icon>Upraviť</wje-button>
                                    <wje-button fill="link" color="primary" data-remove><wje-icon name="trash" slot="start"></wje-icon>Odstrániť</wje-button>
                                </div>
                            </div>
                            <form class="demo-form" novalidate hidden>
                                <wje-input variant="standard" name="street" label="Ulica a číslo" required></wje-input>
                                <wje-input variant="standard" name="town" label="Obec" required></wje-input>
                                <div class="demo-row">
                                    <wje-button color="primary" type="submit">Uložiť</wje-button>
                                    <wje-button color="primary" fill="outline" type="button" data-cancel>Zrušiť</wje-button>
                                </div>
                                <p role="alert" hidden>Vyplňte ulicu a číslo aj názov obce.</p>
                            </form>
                            <div class="demo-row" hidden>
                                <p>Adresa bola odstránená.</p>
                                <wje-button fill="outline" color="primary" data-undo>Obnoviť adresu</wje-button>
                            </div>
                        </div>
                    </wje-card-content>
                </wje-card>`,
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
            uses: 'wje-tooltip, wje-icon',
            html: `
                <div class="demo-stack">
                    <h2>Parkovanie v meste</h2>
                    <p>Máte v zóne trvalý pobyt? Zistite, ktorá karta je pre vás vhodná.</p>
                    <wje-tooltip placement="bottom" offset="8" content="Karta umožňuje parkovať v zóne vášho trvalého pobytu.">
                        <a slot="anchor" href="#parkovanie">Ako získať rezidentskú kartu <wje-icon name="info-circle"></wje-icon></a>
                    </wje-tooltip>
                </div>`,
            setup(root) {
                const tooltip = root.querySelector('wje-tooltip');
                tooltip.addEventListener('focusin', () => tooltip.onShow());
                tooltip.addEventListener('focusout', () => tooltip.onHide());
                tooltip.addEventListener('keydown', event => {
                    if (event.key === 'Escape') tooltip.onHide();
                });
            }
        },
        '1.21': {
            uses: 'wje-divider',
            html: `
                <div class="demo-stack">
                    <h2>Klientske centrum</h2>
                    <p>Na prízemí si vybavíte zmenu pobytu aj parkovaciu kartu.</p>
                    <wje-divider></wje-divider>
                    <h2>Podateľňa</h2>
                    <p>Písomné žiadosti odovzdajte pri okienku číslo 1. Na požiadanie dostanete potvrdenie o prijatí.</p>
                    <wje-divider class="strong-rule"></wje-divider>
                    <a href="#kontakt">Adresa mestského úradu</a>
                </div>`
        },
        '1.22': {
            uses: 'wje-input, wje-button',
            html: `
                <form class="demo-form" novalidate>
                    <h2>Kontakt k podnetu</h2>
                    <p>Polia označené hviezdičkou <strong>*</strong> sú povinné.</p>
                    <wje-input variant="standard" name="email" type="email" label="E-mail" required
                        message-valuemissing="Zadajte e-mail." message-typemismatch="Zadajte platnú e-mailovú adresu."></wje-input>
                    <wje-input variant="standard" name="phone" type="tel" label="Telefón"></wje-input>
                    <div><wje-button type="submit" color="primary">Skontrolovať údaje</wje-button></div>
                    <p role="status"></p>
                </form>`,
            setup(root) {
                const status = root.querySelector('[role="status"]');
                const form = root.querySelector('form');
                const email = form.querySelector('[name="email"]');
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
            html: `
                <h2>Klientske centrum</h2>
                <wje-tab-group variant="top">
                    <wje-tab slot="nav" panel="visit" active>Adresa</wje-tab>
                    <wje-tab slot="nav" panel="times">Hodiny</wje-tab>
                    <wje-tab slot="nav" panel="agenda">Služby</wje-tab>
                    <wje-tab-panel name="visit">
                        <p><strong>Mestský úrad Lipový Brod</strong><br>Lipové námestie 1<br>Bezbariérový vstup je z parku.</p>
                    </wje-tab-panel>
                    <wje-tab-panel name="times"><dl>${hours.map(([day, time]) => `<dt>${day}</dt><dd>${time}</dd>`).join('')}</dl></wje-tab-panel>
                    <wje-tab-panel name="agenda"><div class="demo-stack">${serviceList(services.slice(0, 3))}</div></wje-tab-panel>
                </wje-tab-group>`,
            setup(root) {
                const group = root.querySelector('wje-tab-group');
                const tabs = [...group.querySelectorAll('wje-tab')];
                // The page route already occupies the URL fragment.
                tabs.forEach((tab, index) => {
                    tab.addEventListener('click', event => event.preventDefault());
                    tab.addEventListener('keydown', event => {
                        const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1 };
                        if (!Object.hasOwn(keys, event.key)) return;
                        event.preventDefault();
                        const next = tabs[(keys[event.key] + tabs.length) % tabs.length];
                        group.setActiveTab(next.panel);
                        next.tabIndex = -1;
                        next.focus();
                    });
                });
            }
        },
        '1.24': {
            uses: 'wje-dialog, wje-button, wje-icon',
            html: `
                <h2>Fotografia k podnetu</h2>
                <div><wje-button color="primary" dialog="photo-help">Ako pripraviť fotografiu?</wje-button></div>
                <wje-dialog trigger="photo-help" headline="Ako pripraviť fotografiu?" close-hidden>
                    <wje-button slot="header" label="Zavrieť okno" color="primary" fill="link"><wje-icon name="x" slot="icon-only"></wje-icon></wje-button>
                    <p>Odfoťte miesto tak, aby bolo vidieť aj okolie. Vyhnite sa tváram a evidenčným číslam vozidiel. K podnetu môžete pridať jednu fotografiu vo formáte JPG alebo PNG.</p>
                    <div slot="footer" class="demo-row">
                        <wje-button color="primary">Rozumiem</wje-button>
                    </div>
                </wje-dialog>`,
            setup(root) {
                const dialog = root.querySelector('wje-dialog');
                for (const button of dialog.querySelectorAll('wje-button')) {
                    button.addEventListener('click', () => dialog.close());
                }
            }
        },
        '1.25': {
            uses: 'wje-chip, wje-badge',
            html: `
                <div class="demo-stack">
                    <h2>Podnety z Lipovej ulice</h2>
                    ${[
                        ['Osvetlenie', 'Nesvieti lampa pri priechode', 'Prijatý', 'primary'],
                        ['Chodníky', 'Uvoľnená dlažba pri škole', 'V riešení', 'warning'],
                        ['Zeleň', 'Spadnutý konár na chodníku', 'Vyriešený', 'success']
                    ].map(([area, title, state, color]) => `
                        <article class="demo-row">
                            <wje-chip>${area}</wje-chip>
                            <h3>${title}</h3>
                            <wje-badge color="${color}">${state}</wje-badge>
                        </article>`).join('')}
                    <a href="#podnety">Všetky podnety mesta</a>
                </div>`
        },
        '1.26': {
            uses: 'wje-progress-bar, wje-accordion, wje-accordion-item',
            html: `
                <div class="demo-stack city-steps">
                    <h2>Ako pridať podnet</h2>
                    <p role="status">Krok 1 z 3</p>
                    <wje-progress-bar progress="33" aria-label="Postup pri pridávaní podnetu"></wje-progress-bar>
                    <wje-accordion>
                        <wje-accordion-item class="expanded">
                            <strong slot="headline">1. Vyberte miesto</strong>
                            <p slot="content">Pripravte si názov ulice a najbližšie číslo domu. V parku stačí uviesť orientačný bod, napríklad fontánu.</p>
                        </wje-accordion-item>
                        <wje-accordion-item>
                            <strong slot="headline">2. Opíšte problém</strong>
                            <p slot="content">Uveďte, čo sa stalo a odkedy problém pozorujete. Ak máte fotografiu, môžete ju priložiť.</p>
                        </wje-accordion-item>
                        <wje-accordion-item>
                            <strong slot="headline">3. Skontrolujte údaje</strong>
                            <p slot="content">Skontrolujte miesto a opis. V ukážke sa podnet zobrazí iba vám. <a href="#podnet">Otvoriť formulár podnetu</a></p>
                        </wje-accordion-item>
                    </wje-accordion>
                </div>`,
            setup(root) {
                const steps = [...root.querySelectorAll('wje-accordion-item')];
                root.addEventListener('wje-accordion-item:open', event => {
                    const step = steps.indexOf(event.target) + 1;
                    root.querySelector('[role="status"]').textContent = `Krok ${step} z ${steps.length}`;
                    root.querySelector('wje-progress-bar').setAttribute('progress', Math.round(step * 100 / steps.length));
                });
            }
        },
        '1.27': {
            uses: 'wje-icon',
            html: `
                <div class="demo-stack city-links">
                    <h2>Potrebujete poradiť?</h2>
                    <p>Pred návštevou si pozrite <a href="#otazky">časté otázky</a> alebo <a href="#hodiny">úradné hodiny</a>.</p>
                    <a href="#sluzby">Všetky služby <wje-icon name="arrow-right"></wje-icon></a>
                    <a href="https://www.slovensko.sk/" target="_blank" rel="noopener">Slovensko.sk (otvorí sa v novom okne) <wje-icon name="external-link"></wje-icon></a>
                </div>`
        },
        '1.28': {
            uses: 'wje-icon, HTML table',
            html: `
                <table class="office-hours">
                    <caption>Úradné hodiny klientského centra</caption>
                    <thead><tr><th scope="col">Deň</th><th scope="col">Úradné hodiny</th></tr></thead>
                    <tbody>
                        ${hours.map(([day, time]) => `
                            <tr><th scope="row">${day}</th><td>${time}</td></tr>`).join('')}
                    </tbody>
                </table>
                <a href="#kontakt"><wje-icon name="map-pin"></wje-icon> Ako sa dostať na úrad</a>`
        },
        '1.29': {
            uses: 'wje-pagination',
            html: `
                <div class="demo-stack">
                    <h2>Služby mesta</h2>
                    <p role="status"></p>
                    <div class="demo-stack" data-results></div>
                    <wje-pagination total-items="${services.length}" page-size="3"></wje-pagination>
                </div>`,
            setup(root) {
                const pager = root.querySelector('wje-pagination');
                function update() {
                    const start = pager.page * pager.pageSize;
                    const items = services.slice(start, start + pager.pageSize);
                    root.querySelector('[data-results]').innerHTML = serviceList(items);
                    root.querySelector('[role="status"]').textContent = `Zobrazené služby ${start + 1} – ${start + items.length} z ${services.length}`;
                }
                pager.addEventListener('wje-pagination:page-change', update);
                update();
            }
        },
        '1.30': {
            uses: 'wje-button, wje-icon',
            html: `
                <div class="demo-stack">
                    <h2 tabindex="-1">Služby mesta od A po Z</h2>
                    ${serviceList([...services].sort((a, b) => a[1].localeCompare(b[1], 'sk')))}
                    <div><wje-button color="primary" fill="outline"><wje-icon name="arrow-up" slot="start"></wje-icon>Späť hore</wje-button></div>
                </div>`,
            setup(root) {
                root.querySelector('wje-button').addEventListener('click', () => {
                    root.querySelector('h2').focus({ preventScroll: true });
                    window.scrollTo(0, 0);
                });
            }
        },
        '1.31': {
            uses: 'wje-divider, HTML a',
            html: `
                <div class="demo-stack">
                    <a data-jump href="#city-main">Preskočiť na hlavný obsah</a>
                    <nav class="demo-row" aria-label="Skratky úradu">
                        <a href="#pobyt">Trvalý pobyt</a>
                        <a href="#parkovanie">Parkovanie</a>
                        <a href="#odpad">Odvoz odpadu</a>
                    </nav>
                    <wje-divider></wje-divider>
                    <h2 id="city-main" tabindex="-1">Návšteva mestského úradu</h2>
                    <p>Klientske centrum nájdete na prízemí radnice. V stredu môžete prísť aj po práci, do 17.00.</p>
                    <a href="#hodiny">Všetky úradné hodiny</a>
                </div>`,
            setup: localJumps
        },
        '1.32': {
            uses: 'wje-divider, HTML nav',
            html: `
                <div class="city-contents">
                    <nav aria-label="Obsah stránky">
                        <h2>Na tejto stránke</h2>
                        ${visits.map(([title], index) => `<a data-jump href="#visit-${index}">${title}</a>`).join('')}
                    </nav>
                    <div class="demo-stack">
                        ${visits.map(([title, text, id, label], index) => `
                            <section class="demo-stack">
                                <h2 id="visit-${index}" tabindex="-1">${title}</h2>
                                <p>${text}</p>
                                <a href="#${id}">${label}</a>
                            </section>`).join('<wje-divider></wje-divider>')}
                    </div>
                </div>`,
            setup: localJumps
        }
    });
})();
