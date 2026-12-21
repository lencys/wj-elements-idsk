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
        <section class="cookie-notice" aria-label="Nastavenia cookies">
            <h2 tabindex="-1">Cookies na stránke Lipového Brodu</h2>
            <wje-button type="button" color="primary" fill="link" data-close label="Zavrieť oznámenie">
                <wje-icon name="x"></wje-icon>
            </wje-button>
            <div data-consent>
                <p class="lead">Nevyhnutné cookies zabezpečujú fungovanie stránky. S vaším súhlasom môžeme merať návštevnosť a pamätať si vaše nastavenia.</p>
                <p>Prečítajte si, <a href="#idsk-3-03">ako používame cookies</a>.</p>
                <div class="cookie-actions">
                    <wje-button color="primary" fill="outline" data-cookies="all">Prijať všetky cookies</wje-button>
                    <wje-button color="primary" fill="outline" data-cookies="required">Odmietnuť všetky cookies</wje-button>
                    <a href="#idsk-3-03">Nastavenia cookies</a>
                </div>
            </div>
            <div data-message hidden>
                <p role="status" class="lead"></p>
                <a href="#idsk-3-03">Nastavenia cookies</a>
                <div class="cookie-actions">
                    <wje-button type="button" color="primary" fill="outline" data-close>Skryť správu</wje-button>
                </div>
            </div>
        </section>`;

    const footerColumns = [
        ['Služby mesta', ['pobyt', 'Trvalý pobyt'], ['matrika', 'Matrika'], ['parkovanie', 'Parkovanie'], ['odpad', 'Odvoz odpadu']],
        ['Mestský úrad', ['hodiny', 'Úradné hodiny'], ['kontakt', 'Kontakt'], ['otazky', 'Časté otázky'], ['idsk-3-06', 'Rezervácia návštevy']],
        ['Podnety', ['podnet', 'Pridať podnet'], ['podnety', 'Zoznam podnetov']],
        ['Ukážky IDSK', ['katalog', 'Katalóg'], ['komponenty', 'Komponenty'], ['vzory', 'Vzory'], ['sablony', 'Šablóny stránok']]
    ];

    const messages = [
        ['error', 'alert-triangle', 'Výpadok rezervačného systému', 'Rezervácie na stredu sú dočasne nedostupné. Na úrad môžete prísť aj bez objednania.', 'hodiny', 'Úradné hodiny'],
        ['warning', 'alert-circle', 'Oprava chodníka', 'Počas opravy chodníka na Lipovom námestí použite bezbariérový vstup z mestského parku.', 'kontakt', 'Kde nás nájdete'],
        ['success', 'circle-check', 'Oprava dokončená', 'Lampa pri priechode na Lipovej opäť svieti. Ďakujeme obyvateľom, ktorí poruchu nahlásili.', 'podnety', 'Zoznam podnetov'],
        ['info', 'info-circle', 'Zmena v odvoze odpadu', 'Na Lipovej ulici príde zvozové vozidlo v piatok namiesto štvrtka. Nádoby vyložte pred dom do 6.00.', 'odpad', 'Viac o odpade']
    ];

    Object.assign(window.idskPages, {
        '1.01': {
            uses: 'wje-menu, wje-menu-item, wje-dropdown, wje-sliding-container, wje-button, wje-input, wje-icon, wje-avatar, wje-badge, wje-checkbox',
            html: `
                <div class="demo-stack">
                    <h2>Web mesta</h2>
                    <div class="demo-row">
                        <wje-button color="primary" type="button" data-main><wje-icon slot="start" name="menu-2"></wje-icon>Otvoriť ponuku v hlavičke</wje-button>
                        <a href="#hladat">Vyhľadať službu</a>
                    </div>
                    <h2>Hlavička elektronickej služby</h2>
                    <wje-checkbox data-account checked>Zobraziť ukážkový profil</wje-checkbox>
                    <section class="service-header" aria-label="Podnety pre mesto">
                        <div class="service-bar" lang="sk">
                            <div>
                                <wje-button color="primary" fill="link" data-info aria-expanded="false" aria-controls="service-info">
                                    <span data-en="About the Lipový Brod service demo">Ukážka elektronickej služby mesta Lipový Brod</span>
                                    <wje-icon slot="end" name="chevron-down"></wje-icon>
                                </wje-button>
                                <wje-dropdown placement="bottom-end" offset="5">
                                    <wje-button color="primary" fill="link" slot="trigger">
                                        <span data-en="English">Slovenčina</span>
                                        <wje-icon slot="end" name="chevron-down"></wje-icon>
                                    </wje-button>
                                    <wje-menu active aria-label="Jazyk lišty">
                                        <wje-menu-item lang="sk" aria-current="true">Slovenčina</wje-menu-item>
                                        <wje-menu-item lang="en">English</wje-menu-item>
                                    </wje-menu>
                                </wje-dropdown>
                            </div>
                            <div id="service-info" hidden>
                                <p data-en="Lipový Brod is a fictional town. Try reporting a problem and checking its status in this demo.">Lipový Brod je vymyslené mesto. V ukážke si môžete vyskúšať pridanie podnetu aj kontrolu jeho stavu.</p>
                                <div>
                                    <strong data-en="Use sample data">Použite vymyslené údaje</strong>
                                    <p data-en="Reports stay in your browser. The language switch applies only to this bar.">Podnety zostávajú v prehliadači. Výber jazyka sa vzťahuje len na túto lištu.</p>
                                </div>
                                <a href="#katalog" data-en="Browse all examples">Pozrieť všetky ukážky</a>
                            </div>
                        </div>
                        <div class="service-tools">
                            <a href="#podnety"><wje-icon name="building-bank"></wje-icon><span>Podnety pre mesto<small>Lipový Brod</small></span></a>
                            <wje-button color="primary" fill="link" label="Vyhľadať službu" data-search aria-expanded="false" aria-controls="service-query"><wje-icon name="search"></wje-icon></wje-button>
                            <wje-button color="primary" fill="link" data-user label="Správy" aria-expanded="false" aria-controls="service-inbox"><wje-icon name="mail"></wje-icon></wje-button>
                            <wje-button color="primary" fill="link" data-user label="Oznámenia" aria-expanded="false" aria-controls="service-news">
                                <wje-icon name="bell"></wje-icon><wje-badge color="danger">1</wje-badge>
                            </wje-button>
                            <wje-button color="primary" fill="outline" data-menu aria-controls="service-links" aria-expanded="true"><wje-icon slot="start" name="menu-2"></wje-icon>Menu</wje-button>
                            <wje-button color="primary" fill="link" data-user data-profile>
                                <wje-avatar slot="start" label="Jana Lipová" initials></wje-avatar>Profil
                            </wje-button>
                        </div>
                        <div id="service-inbox" hidden>
                            <strong>Správy</strong>
                            <p>Potvrdili sme prijatie vášho podnetu. Stav vybavenia nájdete v <a href="#podnety">zozname podnetov</a>.</p>
                        </div>
                        <div id="service-news" hidden>
                            <strong>Oznámenia</strong>
                            <p>Na Lipovej ulici sa zmení <a href="#odpad">termín odvozu odpadu</a>.</p>
                        </div>
                        <div id="service-query" hidden>
                            <wje-input variant="standard" label="Vyhľadať službu" placeholder="Napríklad matrika"></wje-input>
                            <div class="demo-row">
                                ${footerColumns[0].slice(1).map(([id, name]) => `<a href="#${id}">${name}</a>`).join('')}
                            </div>
                            <p role="status" hidden>Nenašli sme službu. Skúste iný názov.</p>
                        </div>
                        <nav id="service-links" aria-label="Navigácia služby">
                            <wje-menu variant="megamenu" aria-orientation="horizontal">
                                <wje-menu-item href="#podnety" aria-current="page">Podnety</wje-menu-item>
                                <wje-menu-item href="#podnet">Pridať podnet</wje-menu-item>
                                <wje-menu-item manual aria-label="Pomoc">
                                    Pomoc
                                    <wje-menu slot="submenu" placement="bottom-start" aria-label="Pomoc">
                                        <wje-menu-item href="#otazky">Časté otázky</wje-menu-item>
                                        <wje-menu-item href="#kontakt">Kontakt</wje-menu-item>
                                    </wje-menu>
                                </wje-menu-item>
                            </wje-menu>
                        </nav>
                    </section>
                </div>`,
            setup(root) {
                root.querySelector('[data-main]').onclick = () => {
                    const menu = document.querySelector('#menu');
                    if (menu.offsetWidth) return menu.click();
                    const item = document.querySelector('#nav wje-menu-item[manual]');
                    item.scrollIntoView({ block: 'center' });
                    item.focus();
                    item.click();
                };
                const bar = root.querySelector('.service-bar');
                const about = bar.querySelector('[data-info]');
                const info = bar.querySelector('#service-info');
                about.onclick = () => {
                    info.hidden = !info.hidden;
                    about.setAttribute('aria-expanded', String(!info.hidden));
                };
                const picker = bar.querySelector('wje-dropdown');
                const trigger = picker.querySelector('[slot="trigger"]');
                const languages = picker.querySelectorAll('wje-menu-item');
                const texts = bar.querySelectorAll('[data-en]');
                for (const text of texts) text.dataset.sk = text.textContent;
                for (const item of languages) {
                    item.onclick = () => {
                        bar.lang = item.lang;
                        for (const text of texts) text.textContent = text.dataset[bar.lang];
                        for (const option of languages) option.removeAttribute('aria-current');
                        item.setAttribute('aria-current', 'true');
                        picker.querySelector('wje-menu').setAttribute('aria-label', bar.lang === 'sk' ? 'Jazyk lišty' : 'Bar language');
                        trigger.focus();
                    };
                }
                picker.addEventListener('wje-dropdown:open', () => picker.querySelector('[aria-current]').focus());
                bar.onkeydown = event => {
                    if (event.key !== 'Escape') return;
                    if (picker.contains(event.target)) {
                        picker.onClose();
                        trigger.focus();
                    } else if (!info.hidden) {
                        about.click();
                        about.focus();
                    }
                };
                const profile = root.querySelector('[data-profile]');
                const account = root.querySelector('[data-account]');
                profile.onclick = () => openMenu(profile, true);
                account.addEventListener('wje-toggle:change', () => {
                    for (const action of root.querySelectorAll('[data-user]')) {
                        if (action.getAttribute('aria-expanded') === 'true') action.click();
                        action.hidden = !account.checked;
                    }
                });
                const input = root.querySelector('wje-input');
                let active;
                for (const button of root.querySelectorAll('.service-tools wje-button[aria-controls]')) {
                    const target = root.querySelector('#' + button.getAttribute('aria-controls'));
                    button.onclick = () => {
                        if (!button.hasAttribute('data-menu')) {
                            if (active && active !== button) active.click();
                            active = target.hidden ? button : null;
                        }
                        const badge = button.querySelector('wje-badge');
                        if (badge) badge.hidden = true;
                        target.hidden = !target.hidden;
                        button.setAttribute('aria-expanded', String(!target.hidden));
                        if (!target.hidden && target.contains(input)) input.focus();
                    };
                    target.onkeydown = event => {
                        if (event.key === 'Escape' && active === button) {
                            button.click();
                            button.focus();
                        }
                    };
                }
                const query = root.querySelector('#service-query');
                const links = [...query.querySelectorAll('a')];
                input.addEventListener('wje-input:input', () => {
                    for (const link of links) link.hidden = !normalize(link.textContent).includes(normalize(input.value.trim()));
                    query.querySelector('[role="status"]').hidden = links.some(link => !link.hidden);
                });
            }
        },
        '1.02': {
            uses: 'wje-select, wje-option, wje-button, wje-icon',
            html: `
                <div class="demo-stack">
                    <div class="demo-row">
                        <wje-button color="primary" type="button"><wje-icon slot="start" name="arrow-down"></wje-icon>Prejsť na pätu stránky</wje-button>
                        <wje-select variant="standard" label="Navigácia v päte" placeholder="Podľa šírky obrazovky">
                            <wje-option value="1">Zjednodušená</wje-option>
                            <wje-option value="2">Dva stĺpce</wje-option>
                            <wje-option value="3">Tri stĺpce</wje-option>
                            <wje-option value="4">Štyri stĺpce</wje-option>
                        </wje-select>
                    </div>
                    <section class="footer-preview" aria-label="Päta mesta">
                        <nav aria-label="Odkazy v päte">
                            ${footerColumns.map(([heading, ...links]) => `
                                <div>
                                    <h2>${heading}</h2>
                                    ${links.map(([href, text]) => `<a href="#${href}">${text}</a>`).join('')}
                                </div>`).join('')}
                        </nav>
                        <div class="demo-row">
                            <a href="#idsk-3-03">Nastavenia cookies</a>
                            <a href="#kontakt">Kontakt</a>
                            <a href="#domov">Späť na úvod</a>
                        </div>
                        <div class="demo-row">
                            <p>Ukážka webu fiktívneho mesta Lipový Brod.<br>Vytvorené pomocou <a href="https://elements.webjet.sk/">WJ Elements</a>.</p>
                            <strong><wje-icon name="building-bank"></wje-icon>Lipový Brod</strong>
                        </div>
                    </section>
                </div>`,
            setup(root) {
                root.querySelector('wje-button').onclick = () => {
                    const footer = document.querySelector('body > footer');
                    footer.scrollIntoView();
                    footer.querySelector('a').focus({ preventScroll: true });
                };
                const select = root.querySelector('wje-select');
                const columns = root.querySelectorAll('.footer-preview nav > div');
                select.addEventListener('wje-select:change', () => {
                    root.querySelector('.footer-preview nav').toggleAttribute('data-columns', !!select.value[0]);
                    columns.forEach((column, i) => column.hidden = i >= Number(select.value[0] || 4));
                });
            }
        },
        '1.03': {
            uses: 'wje-button, wje-icon, wje-select, wje-option, wje-checkbox',
            html: `
                <div class="demo-stack">
                    <div class="demo-row">
                        <wje-select variant="standard" label="Veľkosť tlačidiel" placeholder="Veľká">
                            <wje-option value="large">Veľká</wje-option>
                            <wje-option value="medium">Stredná</wje-option>
                            <wje-option value="small">Malá</wje-option>
                        </wje-select>
                        <wje-checkbox>Zakázať akcie</wje-checkbox>
                    </div>
                    <div class="button-samples demo-stack" data-size="large">
                        ${[
                            ['primary', 'Podnet pre mesto', ['Pridať podnet', 'Uložiť koncept', 'Späť', 'Pomoc']],
                            ['success', 'Potvrdenie', ['Potvrdiť termín', 'Schváliť zmenu', 'Súhlasím', 'Prijať']],
                            ['danger', 'Odstránenie', ['', 'Odstrániť prílohu', 'Zrušiť termín', 'Vymazať']],
                            ['white', 'Na tmavom pozadí', ['', '', 'Kontakt', 'Úradné hodiny']]
                        ].map(([color, name, labels]) => `
                            <section data-tone="${color}">
                                <h2>${name}</h2>
                                <div class="demo-row">
                                    ${labels.map((label, index) => !label ? '' : `
                                        <wje-button type="button" color="${color === 'white' ? 'primary' : color}"
                                            ${['', 'fill="outline"', 'fill="link"', 'fill="link" data-compact'][index]}>
                                            ${index === 0 ? '<wje-icon slot="start" name="check"></wje-icon>' : ''}
                                            ${label}${index === 1 ? '<wje-icon slot="end" name="arrow-right"></wje-icon>' : ''}
                                        </wje-button>`).join('')}
                                </div>
                        </section>`).join('')}
                        <section>
                            <h2>Iba s ikonou</h2>
                            <div class="demo-row button-icons">
                                <wje-button type="button" color="primary" label="Vyhľadať"><wje-icon slot="icon-only" name="search"></wje-icon></wje-button>
                                <wje-button type="button" color="primary" fill="outline" label="Upraviť"><wje-icon slot="icon-only" name="pencil"></wje-icon></wje-button>
                                <wje-button type="button" color="success" fill="outline" label="Potvrdiť"><wje-icon slot="icon-only" name="check"></wje-icon></wje-button>
                                <wje-button type="button" color="danger" fill="link" label="Odstrániť"><wje-icon slot="icon-only" name="trash"></wje-icon></wje-button>
                                <wje-button type="button" color="primary" fill="link" label="Zavrieť"><wje-icon slot="icon-only" name="x"></wje-icon></wje-button>
                            </div>
                        </section>
                    </div>
                    <p role="status">Podržte tlačidlo a pozrite si jeho aktívny stav. V ukážke sa nič neuloží ani neodstráni.</p>
                </div>`,
            setup(root) {
                const panel = root.querySelector('.button-samples');
                const buttons = panel.querySelectorAll('wje-button');
                const size = root.querySelector('wje-select');
                const disabled = root.querySelector('wje-checkbox');
                size.addEventListener('wje-select:change', () => panel.dataset.size = size.value[0] || 'large');
                disabled.addEventListener('wje-toggle:change', () => {
                    for (const button of buttons) button.toggleAttribute('disabled', disabled.checked);
                });
                for (const button of buttons) {
                    button.onclick = () => {
                        const name = button.label || button.textContent.trim();
                        root.querySelector('[role="status"]').textContent = 'Vyskúšali ste tlačidlo „' + name + '“. V ukážke sa nič neuložilo ani neodstránilo.';
                    };
                }
            }
        },
        '1.04': {
            uses: 'wje-card, wje-card-content, wje-button, wje-icon, wje-sliding-container',
            html: `
                <div class="demo-stack">
                    <wje-card class="cookie-card">
                        <wje-card-content>${cookieBar}</wje-card-content>
                    </wje-card>
                    <p>Voľba platí len v tejto ukážke. Do zariadenia sa neuložia žiadne cookies.</p>
                    <div class="demo-row">
                        <wje-button color="primary" fill="outline" data-open>Lišta s prekrytím stránky</wje-button>
                        <wje-button color="primary" fill="link" data-essential>Len nevyhnutné cookies</wje-button>
                        <wje-button color="primary" fill="link" data-repeat hidden>Zobraziť oznámenie znova</wje-button>
                    </div>
                </div>
                <wje-sliding-container class="city-cookies" direction="bottom" scope="viewport" max-height="85vh"
                    animation-duration="180" hide-button backdrop backdrop-dismiss role="dialog" aria-modal="true" aria-label="Súbory cookies">
                    ${cookieBar}
                </wje-sliding-container>`,
            setup(root) {
                const panel = root.querySelector('wje-sliding-container');
                const inline = root.querySelector('.cookie-card');
                const open = root.querySelector('[data-open]');
                const repeat = root.querySelector('[data-repeat]');
                function render(bar, message = '', action = 'Skryť správu') {
                    bar.querySelector('[data-consent]').hidden = !!message;
                    bar.querySelector('[data-message]').hidden = !message;
                    bar.querySelector('[role="status"]').textContent = message;
                    bar.querySelector('[data-message] wje-button').textContent = action;
                    if (message) bar.querySelector('h2').focus();
                }
                function showInline(message, action) {
                    inline.hidden = false;
                    repeat.hidden = !message;
                    render(inline, message, action);
                    inline.querySelector('h2').focus();
                }
                repeat.onclick = () => showInline();
                root.querySelector('[data-essential]').onclick = () => {
                    showInline('Táto stránka používa len nevyhnutné cookies. Zabezpečujú správne fungovanie mestských služieb.', 'Rozumiem');
                };
                open.onclick = () => {
                    render(panel);
                    panel.open();
                };
                panel.addEventListener('wje-sliding-container:open', () => panel.querySelector('wje-button').focus());
                panel.addEventListener('wje-sliding-container:afterClose', () => open.focus());
                panel.onkeydown = event => {
                    if (event.key === 'Escape') panel.close();
                    if (event.key !== 'Tab') return;
                    const first = panel.querySelector('wje-button');
                    const last = panel.querySelector('[data-message]').hidden ?
                        panel.querySelector('[data-consent] .cookie-actions a') : panel.querySelector('[data-message] wje-button');
                    if (event.target === (event.shiftKey ? first : last)) {
                        event.preventDefault();
                        (event.shiftKey ? last : first).focus();
                    }
                };
                for (const button of root.querySelectorAll('[data-cookies]')) {
                    button.onclick = () => {
                        const allow = button.dataset.cookies === 'all';
                        window.idskCookies.analytics = allow;
                        window.idskCookies.preferences = allow;
                        const message = (allow ? 'Prijali ste všetky cookies.' : 'Odmietli ste všetky voliteľné cookies.') + ' Svoju voľbu môžete kedykoľvek zmeniť.';
                        repeat.hidden = false;
                        render(panel.contains(button) ? panel : inline, message);
                        if (panel.contains(button)) inline.hidden = true;
                    };
                }
                for (const button of root.querySelectorAll('[data-close]')) {
                    button.onclick = () => {
                        if (panel.contains(button)) return panel.close();
                        inline.hidden = true;
                        repeat.hidden = false;
                        repeat.focus();
                    };
                }
            }
        },
        '1.05': {
            uses: 'wje-input, wje-tooltip, wje-icon, wje-button',
            html() {
                return `<form class="demo-form pattern-form" autocomplete="off" novalidate>
                    <h2>Miesto poruchy</h2>
                    <div class="pattern-field">
                        ${window.idskCaption('street', 'Adresa', 'Uveďte ulicu a číslo domu.', 'Stačí adresa domu najbližšie k poruche.')}
                        <wje-input id="field-street" variant="standard" name="street" aria-label="Adresa" placeholder="Napr. Lipová 12" required
                            aria-describedby="hint-street street-note" message-valuemissing="Uveďte ulicu a číslo domu.">
                            <wje-icon slot="end" name="alert-triangle" aria-hidden="true"></wje-icon>
                        </wje-input>
                        <p id="street-note">Mesto už máte predvyplnené.</p>
                    </div>
                    <wje-input variant="standard" label="Mesto" value="Lipový Brod" disabled></wje-input>
                    ${actions}
                </form>`;
            },
            setup(root) {
                window.idskHints(root);
                const street = root.querySelector('[name="street"]');
                preview(root, () => {
                    if (street.checkValidity() && street.value.trim()) return street.value.trim() + ', Lipový Brod';
                    street.focus();
                    return street.value?.length ? 'Uveďte ulicu a číslo domu.' : '';
                });
            }
        },
        '1.06': {
            uses: 'wje-textarea, wje-tooltip, wje-icon, wje-button',
            gap: 'WJ zobrazuje počítadlo pod poľom. IDSK ho má vnútri poľa.',
            html() {
                return `<form class="demo-form pattern-form" novalidate>
                    <div class="pattern-field">
                        ${window.idskCaption('fault', 'Opis poruchy', 'Stručne opíšte, čo treba opraviť.', 'Uveďte aj miesto, kde ste si poškodenie všimli.')}
                        <wje-textarea id="field-fault" variant="standard" aria-label="Opis poruchy" name="description" rows="2" counter required
                            aria-describedby="hint-fault fault-note" message-valuemissing="Opíšte poruchu."
                            placeholder="Napr. Na lavičke pri fontáne chýba doska."></wje-textarea>
                        <p id="fault-note">Vynechajte mená a kontaktné údaje.</p>
                    </div>
                    ${actions}
                    <wje-textarea variant="standard" label="Poznámka mesta" rows="2" disabled value="Čaká sa na kontrolu podnetu."></wje-textarea>
                </form>`;
            },
            setup(root) {
                window.idskHints(root);
                const input = root.querySelector('wje-textarea');
                input.maxLength = 100;
                preview(root, () => {
                    if (input.checkValidity() && input.value.trim()) return input.value.trim();
                    input.focus();
                    return input.value?.length ? 'Opíšte poruchu.' : '';
                });
            }
        },
        '1.07': {
            gap: 'Vybraná hodnota a zástupný text majú vnútri WJ pevne nastavených 14 px s !important. IDSK používa 16 alebo 19 px podľa šírky obrazovky. Cez part selected-text sa veľkosť nezmení.',
            uses: 'wje-select, wje-option, wje-tooltip, wje-icon, wje-button',
            html() {
                return `<form class="demo-form pattern-form" novalidate>
                    <div class="pattern-field">
                        ${window.idskCaption('day', 'Deň návštevy', 'Vyberte deň návštevy úradu.', 'V stredu má úrad predĺžené úradné hodiny.')}
                        <wje-select id="field-day" variant="standard" aria-label="Deň návštevy" name="day" placeholder="Vyberte možnosť" required
                            aria-describedby="hint-day day-note" message-valuemissing="Vyberte deň návštevy.">
                            <wje-option value="mon">Pondelok</wje-option>
                            <wje-option value="tue">Utorok</wje-option>
                            <wje-option value="wed">Streda</wje-option>
                            <wje-option value="thu" disabled>Štvrtok (nestránkový deň)</wje-option>
                            <wje-option value="fri">Piatok</wje-option>
                        </wje-select>
                        <p id="day-note">Vo štvrtok je nestránkový deň.</p>
                    </div>
                    <p role="status" hidden></p>
                    <div class="demo-row">
                        <wje-button type="submit" color="primary">Overiť úradné hodiny</wje-button>
                        <wje-button type="reset" color="primary" fill="link">Vymazať</wje-button>
                    </div>
                    <wje-select variant="standard" label="Pracovisko" disabled placeholder="Lipový Brod"></wje-select>
                    <div><a href="#hodiny">Úradné hodiny na celý týždeň</a></div>
                </form>`;
            },
            setup(root) {
                window.idskHints(root);
                const day = root.querySelector('wje-select');
                const hours = { mon: '8.00 – 15.00', tue: '8.00 – 15.00', wed: '8.00 – 17.00', fri: '8.00 – 12.00' };
                const status = root.querySelector('[role="status"]');
                day.addEventListener('wje-select:change', () => {
                    status.textContent = hours[day.value[0]] || '';
                    status.hidden = !status.textContent;
                });
                preview(root, () => {
                    if (hours[day.value[0]]) return hours[day.value[0]];
                    day.checkValidity();
                    day.focus();
                    return '';
                });
            }
        },
        '1.08': {
            gap: 'Štvorček má vo WJ pevný okraj 1 px. IDSK používa 2 px.',
            uses: 'wje-checkbox, wje-button',
            html: `
                <form class="demo-form">
                    <h2>O čom chcete dostávať správy?</h2>
                    <p>Vyberte jednu alebo viac tém mestského spravodaja.</p>
                    <div class="city-choices">
                        <wje-checkbox name="streets" aria-describedby="road-hint">Doprava a uzávierky</wje-checkbox>
                        <p id="road-hint">Opravy ciest a obchádzky v meste</p>
                        <wje-checkbox name="waste" aria-describedby="waste-hint">Odvoz odpadu</wje-checkbox>
                        <p id="waste-hint">Zmeny termínov a mimoriadny zber</p>
                        <wje-checkbox name="events" aria-describedby="event-hint">Kultúrne podujatia</wje-checkbox>
                        <p id="event-hint">Koncerty, výstavy a mestské trhy</p>
                        <wje-checkbox name="daily" disabled aria-describedby="daily-hint">Denný súhrn</wje-checkbox>
                        <p id="daily-hint">Túto možnosť pripravujeme.</p>
                        <wje-checkbox disabled checked>Oznamy o výpadkoch služby</wje-checkbox>
                    </div>
                    ${actions}
                </form>`,
            setup(root) {
                const topics = [...root.querySelectorAll('wje-checkbox:not([disabled])')];
                preview(root, () => topics.filter(topic => topic.checked).map(topic => topic.textContent).join(' · ') || 'Nevybrali ste žiadnu voliteľnú tému.');
            }
        },
        '1.09': {
            uses: 'wje-radio-group, wje-radio, wje-button',
            gap: 'WJ označuje výber hrubším prstencom. IDSK má v strede samostatnú bodku.',
            html: `
                <form class="demo-form">
                    <wje-radio-group class="city-choices" name="travel" label="Ako prídete na úrad?">
                        <wje-radio value="walk" aria-describedby="walk-hint">Pešo</wje-radio>
                        <p id="walk-hint">Prístup z námestia aj z parku</p>
                        <wje-radio value="bike" aria-describedby="bike-hint">Na bicykli</wje-radio>
                        <p id="bike-hint">Krytý stojan pri budove</p>
                        <wje-radio value="car" aria-describedby="car-hint">Autom</wje-radio>
                        <p id="car-hint">Krátkodobé parkovanie</p>
                        <wje-radio value="bus" disabled aria-describedby="bus-hint">Mestským autobusom</wje-radio>
                        <p id="bus-hint">Zastávka je dočasne uzavretá.</p>
                    </wje-radio-group>
                    ${actions}
                    <wje-radio-group label="Cieľ cesty" value="office">
                        <wje-radio value="office" disabled>Mestský úrad</wje-radio>
                    </wje-radio-group>
                </form>`,
            setup(root) {
                const directions = {
                    walk: 'Bezbariérový vstup nájdete z parku.',
                    bike: 'Stojany na bicykle sú pri hlavnom vchode.',
                    car: 'Krátkodobé parkovanie je za budovou úradu.'
                };
                const travel = root.querySelector('[name="travel"]');
                preview(root, () => directions[travel.value] || 'Vyberte spôsob dopravy.');
            }
        },
        '1.10': {
            uses: 'idsk-error-summary, wje-input, wje-textarea, wje-button, wje-icon',
            html: `
                <form class="demo-form" autocomplete="off" novalidate>
                    <p>Skontrolujte prázdny formulár. Odkazy v súhrne vás presunú priamo na polia, ktoré treba doplniť.</p>
                    <idsk-error-summary class="errors" role="alert" hidden tabindex="-1"></idsk-error-summary>
                    <wje-input variant="standard" id="issue-title" name="title" label="Čo treba opraviť?" required
                        placeholder="Nesvieti lampa" message-valuemissing="Napíšte, čo treba opraviť."></wje-input>
                    <wje-input variant="standard" id="issue-place" name="place" label="Kde je porucha?" required
                        placeholder="Lipová 12" message-valuemissing="Uveďte miesto poruchy."></wje-input>
                    <wje-textarea variant="standard" id="issue-detail" name="description" rows="2" label="Opis poruchy" required
                        placeholder="Pri priechode pre chodcov je po zotmení tma." message-valuemissing="Opíšte poruchu."></wje-textarea>
                    <div class="demo-row">
                        <wje-button color="primary" type="submit">Skontrolovať údaje</wje-button>
                        <wje-button color="primary" type="reset" fill="link">Vymazať</wje-button>
                    </div>
                    <p role="status" hidden></p>
                </form>`,
            setup(root) {
                const errors = root.querySelector('idsk-error-summary');
                root.querySelector('form').addEventListener('reset', () => errors.show([]));
                preview(root, () => {
                    const problems = [];
                    for (const field of root.querySelectorAll('[required]')) {
                        if (field.checkValidity() && field.value.trim()) continue;
                        problems.push([field, field.getAttribute('message-valuemissing')]);
                    }
                    errors.show(problems);
                    return problems.length ? '' : 'Všetky povinné polia sú vyplnené.';
                });
            }
        },
        '1.11': {
            gap: 'Vnorenému tlačidlu zostáva aj natívny fokus prehliadača. Pole WJ neposkytuje stav disabled ani tlačidlo s vlastným obsahom.',
            uses: 'wje-file-upload, wje-button, wje-icon, wje-img, wje-progress-bar, wje-checkbox',
            html: `
                <div class="city-upload">
                    <div>
                        <h2 id="photo-label">Fotografia poruchy</h2>
                        <p id="photo-hint">Vyberte jeden súbor bez osobných údajov. Fotografia zostane iba v prehliadači.</p>
                    </div>
                    <section hidden>
                        <h3>Vybrané súbory</h3>
                        <div class="attachments"></div>
                    </section>
                    <div class="upload-error" role="alert" hidden>
                        <wje-icon name="alert-triangle" aria-hidden="true"></wje-icon>
                        <span></span>
                    </div>
                    <wje-file-upload auto-process-files="false" max-files="1" max-file-size="5"
                        accepted-types="image/jpeg,image/png" label="Vybrať súbor" aria-labelledby="photo-label" aria-describedby="photo-hint photo-rules">
                        <div class="drop-instructions">
                            <wje-icon name="cloud-upload" aria-hidden="true"></wje-icon>
                            <strong>Nahrajte súbor alebo ho sem presuňte.</strong>
                            <p id="photo-rules">Podporované formáty <strong>JPG, PNG</strong><br>Maximálna veľkosť súboru <strong>5 MB</strong></p>
                        </div>
                    </wje-file-upload>
                    <wje-checkbox hidden>Jednoduchý výber bez zvýraznenej plochy</wje-checkbox>
                </div>`,
            setup(root, state = {}) {
                const upload = root.querySelector('wje-file-upload');
                const files = root.querySelector('.attachments');
                const error = root.querySelector('.upload-error');
                const simple = root.querySelector('wje-checkbox');
                const single = root.hasAttribute('data-photo');
                if (!single) {
                    root.querySelector('#photo-label').textContent = 'Fotografie poruchy';
                    root.querySelector('#photo-hint').textContent = 'Vyberte najviac tri fotografie bez osobných údajov. Zostanú iba v prehliadači.';
                    upload.maxFiles = 3;
                    upload.label = 'Vybrať súbory';
                    simple.hidden = false;
                    simple.addEventListener('wje-toggle:change', () => upload.classList.toggle('simple', simple.checked));
                }
                function showError(text) {
                    error.querySelector('span').textContent = text;
                    error.hidden = false;
                }
                function updatePicker() {
                    files.parentElement.hidden = !files.childElementCount;
                    upload.hidden = files.childElementCount >= upload.maxFiles;
                    simple.hidden = single || upload.hidden;
                }
                function showFile(file) {
                    if (single) state.file = file;
                    const entry = document.createElement('div');
                    entry.className = 'attachment-info';
                    entry.innerHTML = `
                        <wje-icon name="circle-check" aria-hidden="true" hidden></wje-icon>
                        <div class="photo-preview" hidden></div>
                        <span role="status"></span>
                        <wje-progress-bar color="primary" aria-label="Čítanie fotografie" progress="0"></wje-progress-bar>
                        <wje-button type="button" fill="link" color="primary"><wje-icon name="x"></wje-icon></wje-button>`;
                    const progress = entry.querySelector('wje-progress-bar');
                    const image = entry.querySelector('.photo-preview');
                    const remove = entry.querySelector('wje-button');
                    remove.label = 'Odstrániť prílohu ' + file.name;
                    entry.querySelector('span').textContent = file.name + ' (' + Math.ceil(file.size / 1024) + ' kB)';
                    files.append(entry);
                    updatePicker();

                    const reader = new FileReader();
                    function clearFile() {
                        reader.abort();
                        upload.removeFile(file);
                        if (single) delete state.file;
                        const next = entry.nextElementSibling || entry.previousElementSibling;
                        entry.remove();
                        updatePicker();
                        (next?.querySelector('wje-button') || upload).focus();
                    }
                    remove.onclick = clearFile;
                    reader.onprogress = event => {
                        if (event.lengthComputable) progress.progress = Math.round(event.loaded / event.total * 100);
                    };
                    reader.onload = () => {
                        const photo = document.createElement('wje-img');
                        photo.setAttribute('no-lazy', '');
                        photo.setAttribute('alt', 'Náhľad fotografie ' + file.name);
                        photo.src = reader.result;
                        image.append(photo);
                        image.hidden = false;
                        entry.querySelector('wje-icon').hidden = false;
                        progress.hidden = true;
                    };
                    reader.onerror = () => {
                        clearFile();
                        showError('Súbor sa nepodarilo prečítať. Vyberte inú fotografiu.');
                    };
                    reader.readAsDataURL(file);
                }
                if (single && state.file) showFile(state.file);
                upload.addEventListener('wje-file-upload:files-added', event => {
                    const errors = [];
                    error.hidden = true;
                    for (const file of Array.from(event.detail)) {
                        try {
                            upload.assertFilesValid(file);
                        } catch (reason) {
                            upload.removeFile(file);
                            errors.push(file.name + ' – ' + upload.getErrorMessage(reason));
                            continue;
                        }
                        showFile(file);
                    }
                    if (errors.length) showError(errors.join(' '));
                    if (upload.hidden) files.querySelector('wje-button').focus();
                });
            }
        },
        '1.12': {
            uses: 'wje-accordion, wje-accordion-item, wje-badge',
            html: `
                <div class="demo-stack">
                    <h2>Pred návštevou úradu</h2>
                    <wje-accordion multiple class="city-faq">
                        <wje-accordion-item>
                            <strong slot="headline">Ktorý deň je úrad otvorený najdlhšie?</strong>
                            <div slot="description">
                                <div class="demo-row">
                                    <wje-badge color="primary">Úradné hodiny</wje-badge>
                                    <wje-badge color="success">Predĺžený deň</wje-badge>
                                </div>
                                <p>Ak sa na úrad dostanete až po práci, príďte v stredu.</p>
                            </div>
                            <p slot="content">V stredu môžete prísť od 8.00 do 17.00. Pozrite si aj <a href="#hodiny">úradné hodiny na ostatné dni</a>.</p>
                        </wje-accordion-item>
                        <wje-accordion-item>
                            <strong slot="headline">Kde je bezbariérový vstup?</strong>
                            <p slot="description">Pred hlavným vchodom je niekoľko schodov.</p>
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
            uses: 'wje-breadcrumbs, wje-breadcrumb, wje-button, wje-icon',
            html: `
                <div class="demo-stack">
                    <wje-breadcrumbs aria-label="Poloha služby"></wje-breadcrumbs>
                    <h2>Rezervácia návštevy</h2>
                    <p>Vyberte oddelenie a termín návštevy na mestskom úrade.</p>
                    <div><a href="#idsk-3-06">Otvoriť rezerváciu</a></div>
                </div>`,
            setup(root) {
                setTrail(root.querySelector('wje-breadcrumbs'), [
                    { id: 'domov', label: 'Domov', href: '#domov' },
                    { id: 'katalog', label: 'Ukážky IDSK', href: '#katalog' },
                    { id: 'sablony', label: 'Šablóny stránok', href: '#sablony' },
                    { id: 'portal', label: 'Mestský portál', href: '#idsk-3-09' },
                    { id: 'visit', label: 'Rezervácia návštevy' }
                ]);
            }
        },
        '1.14': {
            uses: 'wje-card, wje-card-content, wje-icon',
            html: `
                <div class="demo-stack city-notices">
                    ${[messages[3], messages[0], messages[1], messages[2]].map(([kind, icon, title, text, page, label]) => `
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
            uses: 'wje-card, wje-card-content, wje-button, wje-textarea, wje-icon',
            html: `
                <wje-card class="city-feedback" role="region" aria-label="Lišta spätnej väzby">
                    <wje-card-content>
                        <div class="feedback-row">
                            <div data-question role="group" aria-labelledby="feedback-question">
                                <strong id="feedback-question">Boli tieto informácie pre vás užitočné?</strong>
                                <div class="feedback-actions">
                                    <wje-button color="primary" fill="outline" data-yes>Áno</wje-button>
                                    <wje-button color="primary" fill="outline" data-no>Nie</wje-button>
                                </div>
                            </div>
                            <div data-thanks role="status" tabindex="-1" hidden>
                                <wje-icon name="circle-check" aria-hidden="true"></wje-icon>
                                <strong>Ďakujeme, že nám pomáhate zlepšovať kvalitu portálu.</strong>
                            </div>
                            <wje-button color="primary" fill="link" data-report aria-controls="feedback-report" aria-expanded="false">Oznámte chybu</wje-button>
                        </div>
                        <form class="demo-form" id="feedback-report" novalidate hidden>
                            <wje-textarea variant="standard" name="feedback" rows="3" counter required label="Čo na stránke nefunguje?"
                                message-valuemissing="Opíšte chybu." placeholder="Napríklad odkaz na úradné hodiny"></wje-textarea>
                            <p>Vynechajte osobné údaje. V ukážke sa odpoveď nikam neodošle.</p>
                            <div class="demo-row">
                                <wje-button color="primary" type="submit">Potvrdiť oznámenie</wje-button>
                                <wje-button color="primary" type="button" fill="link" data-back>Späť</wje-button>
                            </div>
                        </form>
                        <p role="status" data-saved hidden>Ďakujeme za upozornenie. Oznámenie zostalo len v ukážke.</p>
                    </wje-card-content>
                </wje-card>
                <wje-button color="primary" fill="link" data-edit hidden>Vyskúšať hodnotenie znova</wje-button>`,
            setup(root) {
                const bar = root.querySelector('.city-feedback');
                const question = bar.querySelector('[data-question]');
                const thanks = bar.querySelector('[data-thanks]');
                const edit = root.querySelector('[data-edit]');
                const report = bar.querySelector('[data-report]');
                const saved = bar.querySelector('[data-saved]');
                const form = bar.querySelector('form');
                const text = form.querySelector('wje-textarea');
                for (const choice of question.querySelectorAll('wje-button')) {
                    choice.onclick = () => {
                        question.hidden = true;
                        thanks.hidden = false;
                        edit.hidden = root.id !== 'example-body';
                        thanks.focus();
                    };
                }
                edit.onclick = () => {
                    edit.hidden = true;
                    thanks.hidden = true;
                    question.hidden = false;
                    question.querySelector('wje-button').focus();
                };
                function toggleReport() {
                    form.hidden = !form.hidden;
                    report.setAttribute('aria-expanded', String(!form.hidden));
                    saved.hidden = true;
                    (form.hidden ? report : text).focus();
                }
                report.onclick = bar.querySelector('[data-back]').onclick = toggleReport;
                form.onsubmit = event => {
                    event.preventDefault();
                    if (!text.checkValidity() || !text.value.trim()) return text.focus();
                    form.reset();
                    toggleReport();
                    saved.hidden = false;
                };
            }
        },
        '1.16': {
            uses: 'wje-card, wje-card-content, wje-icon, wje-button',
            html: `
                <div class="demo-stack">
                    ${messages.map(([kind, icon, title, text, page, label]) => `
                        <wje-card class="city-announcement" data-kind="${kind}">
                            <wje-card-content>
                                <div class="city-message">
                                    <wje-icon name="${icon}" aria-hidden="true"></wje-icon>
                                    <div>
                                        <h2>${title}</h2>
                                        <p>${text}</p>
                                        <a href="#${page}">${label}</a>
                                    </div>
                                    <wje-button type="button" color="primary" fill="link" label="Zavrieť oznam – ${title}">
                                        <wje-icon name="x"></wje-icon>
                                    </wje-button>
                                </div>
                            </wje-card-content>
                        </wje-card>`).join('')}
                    <div><wje-button color="primary" fill="outline" data-restore hidden>Znovu zobraziť všetky oznamy</wje-button></div>
                </div>`,
            setup(root) {
                const notices = [...root.querySelectorAll('.city-announcement')];
                const restore = root.querySelector('[data-restore]');
                for (const notice of notices) {
                    notice.querySelector('wje-button').onclick = () => {
                        notice.hidden = true;
                        restore.hidden = false;
                        const next = notices.find(item => !item.hidden);
                        (next?.querySelector('wje-button') || restore).focus();
                    };
                }
                restore.onclick = () => {
                    for (const notice of notices) notice.hidden = false;
                    restore.hidden = true;
                    notices[0].querySelector('wje-button').focus();
                };
            }
        }
    });
})();
