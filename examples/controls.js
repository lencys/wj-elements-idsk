(function () {
    function preview(root, describe) {
        const form = root.querySelector('form');
        const status = root.querySelector('[role="status"]');
        form.addEventListener('submit', event => {
            event.preventDefault();
            status.textContent = describe();
            status.hidden = !status.textContent;
        });
        form.addEventListener('reset', () => status.hidden = true);
    }

    const actions = `
        <div class="demo-row">
            <wje-button type="submit" color="primary">Zobraziť náhľad</wje-button>
            <wje-button type="reset" color="primary" fill="link">Vymazať</wje-button>
        </div>
        <p role="status" hidden></p>`;

    const cookieBar = `
        <div class="demo-stack">
            <h2>Súbory cookies</h2>
            <p>Nevyhnutné cookies umožňujú fungovanie stránky. S vaším súhlasom môžeme merať návštevnosť a zapamätať si vaše nastavenia. V ukážke sa žiadne cookies neuložia.</p>
            <div class="demo-row">
                <wje-button color="primary" data-cookies="all">Prijať všetky</wje-button>
                <wje-button color="primary" fill="outline" data-cookies="required">Len nevyhnutné</wje-button>
                <a href="#idsk-3-03">Nastaviť cookies</a>
            </div>
        </div>`;

    Object.assign(window.idskPages, {
        '1.01': {
            uses: 'wje-menu, wje-menu-item, wje-sliding-container, wje-button, wje-icon',
            html: `
                <div class="demo-stack">
                    <p>V hlavičke Lipového Brodu nájdete služby, podnety aj kontakty. Na menšej obrazovke sa navigácia otvorí v bočnom paneli.</p>
                    <div class="demo-row">
                        <wje-button color="primary" type="button"><wje-icon slot="start" name="menu-2"></wje-icon>Otvoriť ponuku</wje-button>
                        <a href="#hladat">Vyhľadať službu</a>
                    </div>
                </div>`,
            setup(root) {
                root.querySelector('wje-button').addEventListener('click', () => {
                    const menu = document.querySelector('#menu');
                    if (menu.offsetWidth) return menu.click();
                    const item = document.querySelector('#nav wje-menu-item[manual]');
                    item.scrollIntoView({ block: 'center' });
                    item.focus();
                    item.click();
                });
            }
        },
        '1.02': {
            uses: 'wje-button, wje-icon',
            html: `
                <div class="demo-stack">
                    <p>V päte stránky nájdete zdrojový kód ukážky a odkazy na WJ Elements aj IDSK.</p>
                    <div class="demo-row">
                        <wje-button color="primary" type="button"><wje-icon slot="start" name="arrow-down"></wje-icon>Prejsť na pätu</wje-button>
                        <a href="#kontakt">Kontakt na úrad</a>
                        <a href="#hodiny">Úradné hodiny</a>
                    </div>
                </div>`,
            setup(root) {
                root.querySelector('wje-button').addEventListener('click', () => {
                    const footer = document.querySelector('footer');
                    footer.scrollIntoView();
                    footer.querySelector('a').focus({ preventScroll: true });
                });
            }
        },
        '1.03': {
            uses: 'wje-button, wje-icon',
            html: `
                <div class="demo-stack">
                    <h2>Podnety obyvateľov</h2>
                    <p>Všimli ste si poruchu? Pozrite sa, či ju už niekto nahlásil, alebo pridajte nový podnet.</p>
                    <div class="demo-row">
                        <wje-button color="primary" href="#podnet"><wje-icon slot="start" name="plus"></wje-icon>Pridať podnet</wje-button>
                        <wje-button color="primary" fill="outline" href="#podnety">Zoznam podnetov</wje-button>
                        <wje-button color="primary" fill="link" href="#otazky">Časté otázky<wje-icon slot="end" name="arrow-right"></wje-icon></wje-button>
                    </div>
                    <div class="demo-row">
                        <wje-button color="primary" disabled>Odoslať mestu</wje-button>
                        <p>Odosielanie na úrad je v ukážke vypnuté.</p>
                    </div>
                </div>`
        },
        '1.04': {
            uses: 'wje-card, wje-card-content, wje-button, wje-sliding-container',
            html: `
                <div class="demo-stack">
                    <wje-card>
                        <wje-card-content>${cookieBar}</wje-card-content>
                    </wje-card>
                    <p role="status" hidden></p>
                    <div class="demo-row">
                        <wje-button color="primary" fill="outline" data-open>Vyskúšať lištu s prekrytím stránky</wje-button>
                        <a href="#idsk-3-03">Zmeniť nastavenia cookies</a>
                    </div>
                </div>
                <wje-sliding-container class="city-cookies" direction="bottom" scope="viewport" max-height="85vh"
                    animation-duration="180" hide-button backdrop backdrop-dismiss role="dialog" aria-modal="true" aria-label="Súbory cookies">
                    ${cookieBar}
                </wje-sliding-container>`,
            setup(root) {
                const panel = root.querySelector('wje-sliding-container');
                const open = root.querySelector('[data-open]');
                const status = root.querySelector('[role="status"]');
                const bar = root.querySelector('wje-card');
                const first = panel.querySelector('wje-button');
                const last = panel.querySelector('a');
                open.onclick = () => panel.open();
                panel.addEventListener('wje-sliding-container:open', () => first.focus());
                panel.addEventListener('wje-sliding-container:afterClose', () => open.focus());
                panel.addEventListener('keydown', event => {
                    if (event.key === 'Escape') panel.close();
                    if (event.key !== 'Tab') return;
                    if (event.target === (event.shiftKey ? first : last)) {
                        event.preventDefault();
                        (event.shiftKey ? last : first).focus();
                    }
                });
                for (const button of root.querySelectorAll('[data-cookies]')) {
                    button.onclick = () => {
                        const allow = button.dataset.cookies === 'all';
                        window.idskCookies.analytics = allow;
                        window.idskCookies.preferences = allow;
                        bar.hidden = true;
                        status.hidden = false;
                        status.textContent = allow ? 'Povolili ste všetky cookies.' : 'Povolili ste len nevyhnutné cookies.';
                        if (panel.isOpen) panel.close();
                        else open.focus();
                    };
                }
            }
        },
        '1.05': {
            uses: 'wje-input, wje-button',
            html: `
                <form class="demo-form" autocomplete="off" novalidate>
                    <h2>Miesto poruchy</h2>
                    <wje-input variant="standard" label="Mesto" value="Lipový Brod" disabled></wje-input>
                    <wje-input variant="standard" name="street" label="Ulica a číslo domu" placeholder="Napríklad Lipová 12" required
                        message-valuemissing="Uveďte ulicu a číslo domu."></wje-input>
                    ${actions}
                </form>`,
            setup(root) {
                const street = root.querySelector('[name="street"]');
                preview(root, () => {
                    if (street.checkValidity() && street.value.trim()) return street.value.trim() + ', Lipový Brod';
                    street.focus();
                    return 'Uveďte ulicu a číslo domu.';
                });
            }
        },
        '1.06': {
            uses: 'wje-textarea, wje-button',
            html: `
                <form class="demo-form" novalidate>
                    <p>Opíšte, čo treba opraviť. Vynechajte mená a kontaktné údaje.</p>
                    <wje-textarea variant="standard" label="Opis poruchy" name="description" rows="5" counter
                        placeholder="Na lavičke pri fontáne chýba doska."></wje-textarea>
                    ${actions}
                </form>`,
            setup(root) {
                const input = root.querySelector('wje-textarea');
                preview(root, () => input.value?.trim() || 'Opis poruchy je zatiaľ prázdny.');
            }
        },
        '1.07': {
            gap: 'Vybraná hodnota a zástupný text majú vnútri WJ pevne nastavených 14 px s !important. IDSK používa 16 alebo 19 px podľa šírky obrazovky. Cez part selected-text sa veľkosť nezmení.',
            uses: 'wje-select, wje-option',
            html: `
                <div class="demo-form">
                    <wje-select variant="standard" label="Ktorý deň chcete prísť na úrad?" placeholder="Vyberte deň">
                        <wje-option value="mon">Pondelok</wje-option>
                        <wje-option value="tue">Utorok</wje-option>
                        <wje-option value="wed">Streda</wje-option>
                        <wje-option value="thu">Štvrtok</wje-option>
                        <wje-option value="fri">Piatok</wje-option>
                    </wje-select>
                    <p role="status">Po výbere dňa sa zobrazia úradné hodiny.</p>
                    <a href="#hodiny">Úradné hodiny na celý týždeň</a>
                </div>`,
            setup(root) {
                const day = root.querySelector('wje-select');
                const hours = { mon: '8.00 – 15.00', tue: '8.00 – 15.00', wed: '8.00 – 17.00', thu: 'Nestránkový deň', fri: '8.00 – 12.00' };
                day.addEventListener('wje-select:change', () => {
                    root.querySelector('[role="status"]').textContent = hours[day.value?.[0]] || 'Vyberte deň.';
                });
            }
        },
        '1.08': {
            gap: 'Štvorček má vnútri WJ pevný okraj 1 px. IDSK má 2 px. Veľkosť, zaoblenie a vonkajšie zvýraznenie fungujú samostatne.',
            uses: 'wje-checkbox, wje-button',
            html: `
                <form class="demo-form">
                    <h2>O čom chcete dostávať správy?</h2>
                    <p>Vyberte jednu alebo viac tém mestského spravodaja.</p>
                    <wje-checkbox name="streets">Doprava a uzávierky</wje-checkbox>
                    <wje-checkbox name="waste">Odvoz odpadu</wje-checkbox>
                    <wje-checkbox name="events">Kultúrne podujatia</wje-checkbox>
                    ${actions}
                </form>`,
            setup(root) {
                const topics = [...root.querySelectorAll('wje-checkbox')];
                preview(root, () => topics.filter(topic => topic.checked).map(topic => topic.textContent).join(' · ') || 'Nevybrali ste žiadnu tému.');
            }
        },
        '1.09': {
            uses: 'wje-radio-group, wje-radio, wje-button',
            gap: 'WJ označuje výber hrubším prstencom. IDSK má v strede samostatnú bodku.',
            html: `
                <form class="demo-form">
                    <wje-radio-group name="travel" label="Ako prídete na úrad?">
                        <wje-radio value="walk">Pešo</wje-radio>
                        <wje-radio value="bike">Na bicykli</wje-radio>
                        <wje-radio value="car">Autom</wje-radio>
                    </wje-radio-group>
                    ${actions}
                </form>`,
            setup(root) {
                const directions = {
                    walk: 'Bezbariérový vstup nájdete z parku.',
                    bike: 'Stojany na bicykle sú pri hlavnom vchode.',
                    car: 'Krátkodobé parkovanie je za budovou úradu.'
                };
                preview(root, () => directions[root.querySelector('wje-radio[checked]')?.value] || 'Vyberte spôsob dopravy.');
            }
        },
        '1.10': {
            uses: 'wje-input, wje-button',
            html: `
                <form class="demo-form" autocomplete="off" novalidate>
                    <p>Skontrolujte prázdny formulár. Odkazy v súhrne vás presunú priamo na polia, ktoré treba doplniť.</p>
                    <div class="errors" role="alert" hidden tabindex="-1">
                        <h2>Opravte chyby vo formulári</h2>
                        <ul></ul>
                    </div>
                    <wje-input variant="standard" id="issue-title" name="title" label="Čo treba opraviť?" required
                        placeholder="Nesvieti lampa" message-valuemissing="Napíšte, čo treba opraviť."></wje-input>
                    <wje-input variant="standard" id="issue-place" name="place" label="Kde je porucha?" required
                        placeholder="Lipová 12" message-valuemissing="Uveďte miesto poruchy."></wje-input>
                    <div class="demo-row">
                        <wje-button color="primary" type="submit">Skontrolovať údaje</wje-button>
                        <wje-button color="primary" type="reset" fill="link">Vymazať</wje-button>
                    </div>
                    <p role="status" hidden></p>
                </form>`,
            setup(root) {
                const errors = root.querySelector('.errors');
                const list = errors.querySelector('ul');
                root.querySelector('form').addEventListener('reset', () => errors.hidden = true);
                preview(root, () => {
                    list.replaceChildren();
                    for (const field of root.querySelectorAll('wje-input')) {
                        if (field.checkValidity() && field.value.trim()) continue;
                        const link = document.createElement('a');
                        link.href = '#' + field.id;
                        link.textContent = field.getAttribute('message-valuemissing');
                        link.onclick = event => {
                            event.preventDefault();
                            field.focus();
                        };
                        const item = document.createElement('li');
                        item.append(link);
                        list.append(item);
                    }
                    errors.hidden = !list.childElementCount;
                    if (errors.hidden) return 'Všetky povinné polia sú vyplnené.';
                    errors.focus();
                    return '';
                });
            }
        },
        '1.11': {
            gap: 'Pri výbere súboru zostáva vnútri oranžového obrysu aj natívny fokus prehliadača. Verejný part upload-button sprístupňuje len obal vnoreného tlačidla.',
            uses: 'wje-file-upload, wje-button',
            html: `
                <div class="demo-form">
                    <h2 id="photo-label">Fotografia poruchy</h2>
                    <p id="photo-hint">Vyberte jeden súbor JPG alebo PNG do 5 MB bez osobných údajov. Fotografia zostane iba v prehliadači.</p>
                    <p class="errors" role="alert" hidden></p>
                    <wje-file-upload auto-process-files="false" max-files="1" max-file-size="5"
                        accepted-types="image/jpeg,image/png" label="Vybrať fotografiu" aria-labelledby="photo-label" aria-describedby="photo-hint">
                        <p>Presuňte fotografiu sem alebo ju vyberte zo zariadenia.</p>
                    </wje-file-upload>
                    <div class="attachment-info" hidden>
                        <span role="status"></span>
                        <wje-button type="button" fill="outline" color="primary">Odstrániť prílohu</wje-button>
                    </div>
                </div>`,
            setup(root, state = {}) {
                const upload = root.querySelector('wje-file-upload');
                const details = root.querySelector('.attachment-info');
                const error = root.querySelector('[role="alert"]');
                const remove = details.querySelector('wje-button');
                function showFile(file) {
                    state.file = file;
                    error.hidden = true;
                    upload.hidden = true;
                    details.hidden = false;
                    details.querySelector('span').textContent = file.name + ' (' + Math.ceil(file.size / 1024) + ' kB)';
                }
                if (state.file) showFile(state.file);
                remove.onclick = () => {
                    upload.removeFile(state.file);
                    delete state.file;
                    details.hidden = true;
                    upload.hidden = false;
                    upload.focus();
                };
                upload.addEventListener('wje-file-upload:files-added', event => {
                    const [file] = event.detail;
                    if (!file) return;
                    try {
                        upload.assertFilesValid(file);
                    } catch (reason) {
                        upload.removeFile(file);
                        error.textContent = upload.getErrorMessage(reason);
                        error.hidden = false;
                        return;
                    }
                    showFile(file);
                    remove.focus();
                });
            }
        },
        '1.12': {
            uses: 'wje-accordion, wje-accordion-item',
            html: `
                <div class="demo-stack">
                    <h2>Pred návštevou úradu</h2>
                    <wje-accordion multiple>
                        <wje-accordion-item>
                            <strong slot="headline">Ktorý deň je úrad otvorený najdlhšie?</strong>
                            <p slot="content">V stredu môžete prísť od 8.00 do 17.00. Pozrite si aj <a href="#hodiny">úradné hodiny na ostatné dni</a>.</p>
                        </wje-accordion-item>
                        <wje-accordion-item>
                            <strong slot="headline">Kde je bezbariérový vstup?</strong>
                            <p slot="content">Zo strany mestského parku vedie rampa priamo do vstupnej haly. Informačný pult nájdete oproti hlavnému vchodu.</p>
                        </wje-accordion-item>
                        <wje-accordion-item>
                            <strong slot="headline">Čo si mám priniesť?</strong>
                            <p slot="content">Doklady závisia od toho, čo vybavujete. V <a href="#sluzby">zozname služieb</a> si vyberte svoju záležitosť.</p>
                        </wje-accordion-item>
                    </wje-accordion>
                </div>`
        },
        '1.13': {
            uses: 'wje-breadcrumbs, wje-breadcrumb, wje-button',
            html: `
                <div class="demo-stack">
                    <wje-breadcrumbs aria-label="Poloha služby"></wje-breadcrumbs>
                    <h2>Parkovanie</h2>
                    <p>Na úzkej obrazovke sa cesta k službe skráti. Odkazy vedú na nadradené stránky mesta.</p>
                    <div><a href="#parkovanie">Otvoriť službu Parkovanie</a></div>
                </div>`,
            setup(root) {
                setTrail(root.querySelector('wje-breadcrumbs'), [
                    { id: 'domov', label: 'Domov', href: '#domov' },
                    { id: 'sluzby', label: 'Služby', href: '#sluzby' },
                    { id: 'parkovanie', label: 'Parkovanie' }
                ]);
            }
        },
        '1.14': {
            uses: 'wje-card, wje-card-content, wje-icon',
            html: `
                <div class="demo-stack">
                    ${[
                        ['info', 'info-circle', 'Informácia', 'V stredu je úrad otvorený do 17.00.', 'hodiny', 'Úradné hodiny'],
                        ['success', 'circle-check', 'Oprava dokončená', 'Lampa pri priechode na Lipovej opäť svieti.', 'podnety', 'Zoznam podnetov'],
                        ['warning', 'alert-triangle', 'Upozornenie', 'Počas opravy chodníka vstúpte do budovy z parku.', 'kontakt', 'Kde nás nájdete'],
                        ['error', 'alert-circle', 'Podnet sa nepodarilo pridať', 'Chýba miesto poruchy. Doplňte ulicu alebo orientačný bod.', 'podnet', 'Prejsť na formulár']
                    ].map(([kind, icon, title, text, page, label]) => `
                        <wje-card class="city-notice" data-kind="${kind}">
                            <wje-card-content>
                                <div class="city-message">
                                    <wje-icon name="${icon}" aria-hidden="true"></wje-icon>
                                    <div>
                                        <h2>${title}</h2>
                                        <p>${text}</p>
                                        <a href="#${page}">${label}</a>
                                    </div>
                                </div>
                            </wje-card-content>
                        </wje-card>`).join('')}
                </div>`
        },
        '1.15': {
            uses: 'wje-card, wje-card-content, wje-button, wje-textarea',
            html: `
                <wje-card class="city-feedback">
                    <wje-card-content>
                        <div class="demo-row" data-question>
                            <strong>Pomohla vám táto stránka?</strong>
                            <wje-button color="primary" fill="outline" data-yes>Áno</wje-button>
                            <wje-button color="primary" fill="outline" data-no>Nie</wje-button>
                        </div>
                        <form class="demo-form" hidden>
                            <wje-textarea variant="standard" name="feedback" rows="3" counter
                                label="Čo vám chýbalo? (nepovinné)" placeholder="Napríklad informácia o bezbariérovom vstupe"></wje-textarea>
                            <p>Vynechajte osobné údaje. V ukážke sa odpoveď nikam neodošle.</p>
                            <div class="demo-row">
                                <wje-button color="primary" type="submit">Potvrdiť hodnotenie</wje-button>
                                <wje-button color="primary" type="button" fill="link" data-back>Späť</wje-button>
                            </div>
                        </form>
                        <div class="demo-row" data-thanks hidden>
                            <p role="status">Ďakujeme za spätnú väzbu.</p>
                            <wje-button color="primary" fill="link" data-edit>Zmeniť hodnotenie</wje-button>
                        </div>
                    </wje-card-content>
                </wje-card>`,
            setup(root) {
                const bar = root.querySelector('.city-feedback');
                const question = bar.querySelector('[data-question]');
                const form = bar.querySelector('form');
                const thanks = bar.querySelector('[data-thanks]');
                function show(panel) {
                    for (const part of [question, form, thanks]) part.hidden = part !== panel;
                    panel.querySelector('wje-textarea, wje-button').focus();
                }
                bar.querySelector('[data-yes]').onclick = () => show(thanks);
                bar.querySelector('[data-no]').onclick = () => show(form);
                bar.querySelector('[data-back]').onclick = bar.querySelector('[data-edit]').onclick = () => show(question);
                form.onsubmit = event => {
                    event.preventDefault();
                    form.reset();
                    show(thanks);
                };
            }
        },
        '1.16': {
            uses: 'wje-card, wje-card-content, wje-icon, wje-button',
            html: `
                <wje-card class="city-announcement">
                    <wje-card-content>
                        <div class="demo-row">
                            <div class="city-message">
                                <wje-icon name="speakerphone" aria-hidden="true"></wje-icon>
                                <p><strong>Zmena v odvoze odpadu.</strong> Na Lipovej ulici príde zvozové vozidlo v piatok namiesto štvrtka. <a href="#odpad">Viac o odpade</a></p>
                            </div>
                            <wje-button color="primary" fill="link"><wje-icon slot="start" name="x"></wje-icon>Zavrieť</wje-button>
                        </div>
                    </wje-card-content>
                </wje-card>
                <wje-button color="primary" fill="outline" hidden>Znovu zobraziť oznam</wje-button>`,
            setup(root) {
                const notice = root.querySelector('.city-announcement');
                const [close, restore] = root.querySelectorAll('wje-button');
                close.onclick = restore.onclick = () => {
                    notice.hidden = !notice.hidden;
                    restore.hidden = !notice.hidden;
                    (notice.hidden ? restore : close).focus();
                };
            }
        }
    });
})();
