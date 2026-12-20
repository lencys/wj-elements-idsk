(() => {
    // All previews stay in this page. The examples share the same validation and reset flow.
    function preview(uses, fields, action, result) {
        return {
            uses: uses + ', wje-button',
            html: `
                <form class="demo-form" autocomplete="off" novalidate>
                    ${fields}
                    <div class="demo-row">
                        <wje-button type="submit" color="primary">${action}</wje-button>
                        <wje-button type="reset" fill="link" color="primary">Vymazať</wje-button>
                    </div>
                    <p class="errors" role="alert" hidden tabindex="-1"></p>
                    <p class="pattern-result" role="status" hidden></p>
                </form>`,
            setup(root) {
                const form = root.querySelector('form');
                const error = form.querySelector('[role="alert"]');
                const status = form.querySelector('[role="status"]');
                function clear() {
                    status.hidden = true;
                    error.hidden = true;
                }
                form.addEventListener('reset', clear);
                form.addEventListener('input', clear);
                form.addEventListener('wje-radio-group:change', clear);
                form.addEventListener('wje-toggle:change', clear);
                form.addEventListener('submit', event => {
                    event.preventDefault();
                    clear();
                    const invalid = [...form.querySelectorAll('wje-input, wje-radio-group')].find(field =>
                        !field.checkValidity() || (field.required && !field.value?.trim()));
                    const data = new FormData(form);
                    const message = invalid?.getAttribute('message') || invalid?.getAttribute('message-valuemissing');
                    const summary = invalid ? '' : result(data);
                    if (!summary) {
                        error.textContent = message || form.querySelector('fieldset')?.dataset.error || 'Skontrolujte povinné polia.';
                        error.hidden = false;
                        error.focus();
                        return;
                    }
                    status.textContent = summary;
                    status.hidden = false;
                });
            }
        };
    }

    const contacts = `
        <wje-input name="email" type="email" variant="standard" label="E-mail" required
            placeholder="jana@example.org" message="Uveďte e-mail v tvare jana@example.org."></wje-input>
        <wje-input name="phone" type="tel" variant="standard" label="Telefón (nepovinné)"
            placeholder="+421 900 000 000"></wje-input>`;

    const agenda = [
        ['Matrika', 'Vydanie ďalšieho vyhotovenia matričného dokladu.', '#matrika', 'file-certificate'],
        ['Trvalý pobyt', 'Zmena adresy a potvrdenie o pobyte.', '#pobyt', 'home'],
        ['Parkovanie', 'Vybavenie rezidentskej karty pre vaše vozidlo.', '#parkovanie', 'car'],
        ['Odvoz odpadu', 'Termíny zvozu a výmena poškodenej nádoby.', '#odpad', 'trash']
    ];

    Object.assign(window.idskPages, {
        '2.01': {
            uses: 'wje-menu, wje-menu-item, wje-breadcrumbs, wje-card, wje-button',
            html: `
                <div class="pattern-columns">
                    <section class="demo-stack">
                        <h2>Klientske centrum v Lipovom Brode</h2>
                        <p>Na prízemí radnice si vybavíte zmenu pobytu, parkovaciu kartu aj výmenu nádoby na odpad. Poradové číslo si vezmite pri vstupe.</p>
                        <div class="demo-row">
                            <wje-button color="primary" href="#idsk-2-03">Vybrať termín návštevy</wje-button>
                            <a href="#sluzby">Všetky služby</a>
                        </div>
                    </section>
                    <aside>
                        <wje-card>
                            <wje-card-content>
                                <h3>Ako sa k nám dostanete</h3>
                                <p>Lipové námestie 1, Lipový Brod. Bezbariérový vstup je zo strany parku.</p>
                                <a href="#hodiny">Úradné hodiny</a>
                            </wje-card-content>
                        </wje-card>
                    </aside>
                </div>`
        },
        '2.02': {
            uses: 'wje-divider, wje-button, wje-icon',
            html: `
                <section class="demo-stack pattern-text">
                    <h2>Poškodená nádoba na odpad</h2>
                    <p>Chýba na nádobe koliesko alebo sa nedá zatvoriť veko? Opravu môžete nahlásiť technickým službám.</p>
                    <wje-divider></wje-divider>
                    <h3>Čo budete potrebovať</h3>
                    <ul>
                        <li>Ulicu a číslo domu, pri ktorom nádoba stojí.</li>
                        <li>Objem nádoby v litroch a krátky opis poškodenia.</li>
                        <li>Fotografiu poškodenia, ak ju máte.</li>
                    </ul>
                    <div class="demo-row">
                        <wje-button color="primary" href="#podnet">Nahlásiť poškodenie<wje-icon slot="end" name="arrow-right"></wje-icon></wje-button>
                        <a href="#odpad">Viac o odvoze odpadu</a>
                    </div>
                </section>`
        },
        '2.03': {
            uses: 'wje-stepper, wje-step, wje-radio-group, wje-radio, wje-button',
            html: `
                <div class="demo-stack pattern-text">
                    <h2>Návšteva klientskeho centra</h2>
                    <p>Vyskúšajte si výber termínu. Ukážka nevytvára skutočnú rezerváciu.</p>
                    <wje-stepper active="primary" done="success" aria-label="Výber termínu návštevy">
                        <wje-step label="Služba">
                            <wje-radio-group name="service" label="Čo potrebujete vybaviť?" value="Trvalý pobyt">
                                <wje-radio value="Trvalý pobyt">Trvalý pobyt</wje-radio>
                                <wje-radio value="Parkovanie">Parkovanie</wje-radio>
                                <wje-radio value="Matrika">Matrika</wje-radio>
                            </wje-radio-group>
                        </wje-step>
                        <wje-step label="Čas">
                            <wje-radio-group name="time" label="Kedy vám vyhovuje návšteva?" value="pondelok o 9.00">
                                <wje-radio value="pondelok o 9.00">Pondelok o 9.00</wje-radio>
                                <wje-radio value="streda o 15.30">Streda o 15.30</wje-radio>
                                <wje-radio value="piatok o 10.00">Piatok o 10.00</wje-radio>
                            </wje-radio-group>
                        </wje-step>
                        <wje-step label="Prehľad">
                            <h3>Skontrolujte výber</h3>
                            <dl><dt>Služba</dt><dd></dd><dt>Termín</dt><dd></dd></dl>
                        </wje-step>
                    </wje-stepper>
                    <p class="pattern-result" role="status" hidden></p>
                </div>`,
            setup(root) {
                const steps = root.querySelector('wje-stepper');
                const status = root.querySelector('[role="status"]');
                const answers = steps.querySelectorAll('wje-radio-group');
                const values = steps.querySelectorAll('dd');
                function update() {
                    status.hidden = true;
                    answers.forEach((field, index) => values[index].textContent = field.value);
                }
                steps.addEventListener('stepper:next', update);
                steps.addEventListener('stepper:prev', update);
                steps.addEventListener('stepper:finish', () => {
                    status.textContent = 'Výber v ukážke je potvrdený. ' + answers[0].value + ', ' + answers[1].value + '.';
                    status.hidden = false;
                });
            }
        },
        '2.04': preview('wje-radio-group, wje-radio', `
            <wje-radio-group label="Ako si chcete prevziať potvrdenie o pobyte?" name="delivery" required
                message-valuemissing="Vyberte jeden spôsob prevzatia.">
                <wje-radio value="desk">Osobne na ohlasovni</wje-radio>
                <wje-radio value="post">Poštou na adresu pobytu</wje-radio>
                <wje-radio value="box">Do elektronickej schránky</wje-radio>
            </wje-radio-group>`, 'Zobraziť ďalší krok', data => ({
                desk: 'Príďte k okienku číslo 1 na prízemí radnice.',
                post: 'V ďalšom kroku skontrolujete ulicu, číslo domu a PSČ.',
                box: 'Pred odoslaním si overte, či máte schránku aktivovanú na doručovanie.'
            })[data.get('delivery')]),
        '2.05': preview('wje-checkbox', `
            <fieldset class="pattern-options" data-error="Vyberte aspoň jeden druh odpadu.">
                <legend>Ktoré termíny odvozu vás zaujímajú?</legend>
                <p>Môžete vybrať viac možností.</p>
                <wje-checkbox name="waste" value="Papier v pondelok">Papier</wje-checkbox>
                <wje-checkbox name="waste" value="Plasty v stredu">Plasty a kovy</wje-checkbox>
                <wje-checkbox name="waste" value="Sklo v piatok">Sklo</wje-checkbox>
            </fieldset>`, 'Zobraziť termíny', data => data.getAll('waste').filter(value => value !== 'off').join('. ')),
        '2.06': preview('wje-input', `
            <h2>Údaje žiadateľa</h2>
            <p>Na vyskúšanie použite vymyslené meno. Polia s hviezdičkou sú povinné.</p>
            <div class="pattern-pair">
                <wje-input name="first" variant="standard" label="Meno" required placeholder="Jana" message-valuemissing="Zadajte meno."></wje-input>
                <wje-input name="last" variant="standard" label="Priezvisko" required placeholder="Lipová" message-valuemissing="Zadajte priezvisko."></wje-input>
            </div>
            <wje-input name="title" variant="standard" label="Titul pred menom (nepovinné)" placeholder="Ing."></wje-input>`,
            'Zobraziť meno na žiadosti', data => ['title', 'first', 'last'].map(key => data.get(key).trim()).filter(Boolean).join(' ')),
        '2.07': preview('wje-input', `
            <h2>Adresa na doručenie</h2>
            <p>Zadajte vzorovú adresu na Slovensku. Polia s hviezdičkou sú povinné.</p>
            <div class="pattern-pair">
                <wje-input name="street" variant="standard" label="Ulica" required placeholder="Lipové námestie" message-valuemissing="Doplňte ulicu."></wje-input>
                <wje-input name="house" variant="standard" label="Číslo domu" required placeholder="12/A" message-valuemissing="Doplňte číslo domu."></wje-input>
            </div>
            <div class="pattern-pair">
                <wje-input name="town" variant="standard" label="Obec" required placeholder="Lipový Brod" message-valuemissing="Doplňte obec."></wje-input>
                <wje-input name="postcode" variant="standard" label="PSČ" required placeholder="123 45" maxlength="6"
                    pattern="[0-9]{3} ?[0-9]{2}" message="Zadajte päť číslic PSČ, napríklad 123 45."></wje-input>
            </div>`, 'Skontrolovať adresu', data => `${data.get('street')} ${data.get('house')}, ${data.get('postcode')} ${data.get('town')}`),
        '2.08': preview('wje-input', `
            <h2>Kontakt pre odpoveď</h2>
            <p>Vyskúšajte si kontrolu vzorového e-mailu. Údaje zostanú iba v tejto ukážke.</p>
            ${contacts}`, 'Skontrolovať kontakt', data => [data.get('email'), data.get('phone')].filter(Boolean).join(' · ')),
        '2.09': {
            uses: 'wje-accordion, wje-accordion-item, wje-button',
            html: `
                <div class="demo-stack pattern-text">
                    <h2>Pred návštevou matriky</h2>
                    <div class="demo-row">
                        <wje-button fill="link" color="primary">Rozbaliť všetko</wje-button>
                        <wje-button fill="link" color="primary">Zbaliť všetko</wje-button>
                    </div>
                    <wje-accordion multiple>
                        <wje-accordion-item>
                            <strong slot="headline">Kde nájdem matriku?</strong>
                            <p slot="content">Na prvom poschodí radnice v miestnosti číslo 12. Výťah nájdete za informačným pultom.</p>
                        </wje-accordion-item>
                        <wje-accordion-item>
                            <strong slot="headline">Môžem prísť po práci?</strong>
                            <p slot="content">V stredu je matrika otvorená do 17.00. <a href="#hodiny">Pozrieť všetky úradné hodiny</a></p>
                        </wje-accordion-item>
                        <wje-accordion-item>
                            <strong slot="headline">Ako si dohodnem termín sobáša?</strong>
                            <p slot="content">Pripravte si dva možné termíny a na matrike si overte dostupnosť obradnej siene. <a href="#matrika">Služby matriky</a></p>
                        </wje-accordion-item>
                    </wje-accordion>
                </div>`,
            setup(root) {
                const [expand, collapse] = root.querySelectorAll('wje-button');
                const accordion = root.querySelector('wje-accordion');
                expand.addEventListener('click', () => accordion.querySelectorAll('wje-accordion-item').forEach(item => item.expand()));
                collapse.addEventListener('click', () => accordion.collapseAll());
            }
        },
        '2.10': {
            uses: 'wje-img, wje-button, wje-icon',
            html: `
                <section class="hero">
                    <div class="demo-stack">
                        <h2>Vitajte v Lipovom Brode</h2>
                        <p>Presťahovali ste sa k nám? Na jednom mieste nájdete informácie o prihlásení pobytu, parkovaní aj odvoze odpadu.</p>
                        <div class="demo-row">
                            <wje-button color="primary" href="#pobyt">Prihlásiť pobyt<wje-icon slot="end" name="arrow-right"></wje-icon></wje-button>
                            <a href="#sluzby">Prezrieť služby mesta</a>
                        </div>
                    </div>
                    <wje-img src="./assets/lipovy-brod.webp" no-lazy alt="Radnica a kamenný most v Lipovom Brode"></wje-img>
                </section>`
        },
        '2.11': {
            uses: 'wje-card, wje-card-content, wje-icon',
            html: `
                <div class="pattern-columns">
                    <article class="demo-stack">
                        <h2>Pešo na radnicu počas opravy mosta</h2>
                        <p>Chodník na kamennom moste je počas opravy uzavretý. Z autobusovej stanice sa na námestie dostanete cez lávku pri knižnici.</p>
                        <h3>Bezbariérová trasa</h3>
                        <ol>
                            <li>Od stanice pokračujte po Nábrežnej ulici k lávke.</li>
                            <li>Za lávkou odbočte do parku a držte sa hlavnej cesty.</li>
                            <li>Na konci aleje použite bočný vchod do radnice.</li>
                        </ol>
                        <a href="#kontakt">Adresa a kontakt na úrad</a>
                    </article>
                    <aside>
                        <wje-card>
                            <wje-card-content>
                                <wje-icon name="car" aria-hidden="true"></wje-icon>
                                <h3>Prichádzate autom?</h3>
                                <p>Parkovisko za radnicou je prístupné z Lipovej ulice.</p>
                                <a href="#parkovanie">Možnosti parkovania</a>
                            </wje-card-content>
                        </wje-card>
                    </aside>
                </div>`
        },
        '2.12': {
            uses: 'wje-list, wje-item, wje-icon',
            html: `
                <section class="demo-stack pattern-text">
                    <h2>Čo vybavíte na prízemí</h2>
                    <wje-list role="list">
                        ${agenda.slice(1).map(([title, description, href], i) => `
                            <wje-item role="listitem">
                                <a href="${href}">${title} na okienku č. ${i + 1}</a>
                                <wje-icon slot="end" name="arrow-right" aria-hidden="true"></wje-icon>
                            </wje-item>`).join('')}
                    </wje-list>
                    <a href="#hodiny">Kedy je klientske centrum otvorené?</a>
                </section>`
        },
        '2.13': {
            uses: 'wje-card, wje-card-content, wje-badge',
            html: `
                <section class="demo-stack">
                    <h2>Oznamy mesta</h2>
                    <div class="demo-grid">
                        <wje-card>
                            <wje-card-content>
                                <wje-badge color="primary">Doprava</wje-badge>
                                <h3>Oprava mosta</h3>
                                <p>Počas výmeny zábradlia vedie pešia obchádzka cez park.</p>
                                <a href="#idsk-2-11">Trasa k radnici</a>
                            </wje-card-content>
                        </wje-card>
                        <wje-card>
                            <wje-card-content>
                                <wje-badge color="success">Životné prostredie</wje-badge>
                                <h3>Jarné upratovanie</h3>
                                <p>Odvoz papiera, plastov a skla si pozriete podľa druhu odpadu.</p>
                                <a href="#idsk-2-05">Vybrať druh odpadu</a>
                            </wje-card-content>
                        </wje-card>
                        <wje-card>
                            <wje-card-content>
                                <wje-badge color="primary">Vzdelávanie</wje-badge>
                                <h3>Deň otvorených dverí</h3>
                                <p>Spoznajte mestské škôlky a dohodnite si návštevu s dieťaťom.</p>
                                <a href="#skolky">Materské školy v meste</a>
                            </wje-card-content>
                        </wje-card>
                    </div>
                </section>`
        },
        '2.14': {
            uses: 'wje-card, wje-card-content, wje-icon',
            html: `
                <section class="demo-stack">
                    <h2>Najčastejšie vyhľadávané služby</h2>
                    <div class="services">
                        ${agenda.map(([title, description, href, icon]) => `
                            <a href="${href}">
                                <wje-card>
                                    <wje-card-content>
                                        <div aria-hidden="true">
                                            <wje-icon name="${icon}"></wje-icon>
                                            <wje-icon name="arrow-right"></wje-icon>
                                        </div>
                                        <h3>${title}</h3>
                                        <p>${description}</p>
                                    </wje-card-content>
                                </wje-card>
                            </a>`).join('')}
                    </div>
                </section>`
        },
        '2.15': {
            uses: 'wje-divider, wje-input, wje-button',
            html: `
                <section class="demo-stack pattern-text">
                    <h2>Výmena nádoby na odpad</h2>
                    <p>Skontrolujte vzorový podnet. Pred potvrdením môžete upraviť kontaktné údaje.</p>
                    <div>
                        <h3>Hlásenie poruchy</h3>
                        <dl>
                            <dt>Miesto</dt><dd>Lipová 12, Lipový Brod</dd>
                            <dt>Objem nádoby</dt><dd>120 litrov</dd>
                            <dt>Poškodenie</dt><dd>Uvoľnené koliesko</dd>
                        </dl>
                    </div>
                    <wje-divider></wje-divider>
                    <div data-summary>
                        <div class="demo-row">
                            <h3>Kontaktné údaje</h3>
                            <wje-button fill="link" color="primary">Upraviť kontakt</wje-button>
                        </div>
                        <dl><dt>E-mail</dt><dd>jana@example.org</dd><dt>Telefón</dt><dd>Neuvedený</dd></dl>
                    </div>
                    <form class="demo-form" autocomplete="off" novalidate hidden>
                        ${contacts}
                        <div class="demo-row">
                            <wje-button type="submit" color="primary">Uložiť kontakt</wje-button>
                            <wje-button type="button" fill="link" color="primary">Zrušiť</wje-button>
                        </div>
                        <p class="errors" role="alert" hidden>Uveďte e-mail v tvare jana@example.org.</p>
                    </form>
                    <p role="status" hidden>Kontakt v ukážke je upravený.</p>
                </section>`,
            setup(root) {
                const summary = root.querySelector('[data-summary]');
                const [email, phone] = summary.querySelectorAll('dd');
                const edit = summary.querySelector('wje-button');
                const form = root.querySelector('form');
                const [address, number] = form.querySelectorAll('wje-input');
                const error = form.querySelector('[role="alert"]');
                const status = root.querySelector('[role="status"]');
                function close() {
                    form.hidden = true;
                    summary.hidden = false;
                    edit.focus();
                }
                edit.addEventListener('click', () => {
                    form.reset();
                    address.value = email.textContent;
                    number.value = phone.textContent === 'Neuvedený' ? '' : phone.textContent;
                    summary.hidden = true;
                    error.hidden = true;
                    status.hidden = true;
                    form.hidden = false;
                    address.focus();
                });
                form.querySelector('[type="button"]').addEventListener('click', close);
                form.addEventListener('submit', event => {
                    event.preventDefault();
                    if (!address.checkValidity()) {
                        error.hidden = false;
                        address.focus();
                        return;
                    }
                    email.textContent = address.value.trim();
                    phone.textContent = number.value.trim() || 'Neuvedený';
                    close();
                    status.hidden = false;
                });
            }
        },
        '2.16': preview('wje-checkbox', `
            <h2>Potvrdenie vzorového podnetu</h2>
            <p>V tejto ukážke potvrdíte kontrolu údajov. Podnet sa mestu neodošle.</p>
            <fieldset class="pattern-options" data-error="Pred potvrdením označte, že ste skontrolovali údaje.">
                <legend>Vyhlásenie žiadateľa</legend>
                <wje-checkbox name="confirmed" value="yes" required>Skontroloval som údaje o poškodení nádoby a potvrdzujem ich správnosť.</wje-checkbox>
            </fieldset>
            <a href="#idsk-2-15">Pozrieť vzorové zhrnutie</a>`, 'Potvrdiť vyhlásenie', data =>
            data.get('confirmed') === 'yes' && 'Vyhlásenie ste potvrdili iba v tejto ukážke.')
    });
})();
