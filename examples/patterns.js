(() => {
    const required = '<span class="pattern-required" aria-hidden="true">*</span>';

    function help(text) {
        return `<wje-tooltip placement="bottom" offset="8" content="${text}">
            <wje-icon slot="anchor" name="info-circle" tabindex="0" aria-label="${text}"></wje-icon>
        </wje-tooltip>`;
    }

    // Labels with a hint between the title and control use standard form associations.
    function caption(name, title, hint, tip) {
        return `<div class="pattern-caption">
                <label for="field-${name}">${title} ${required}</label>${tip ? help(tip) : ''}
            </div>
            <p id="hint-${name}">${hint}</p>`;
    }

    function hints(form) {
        for (const tip of form.querySelectorAll('wje-tooltip')) {
            tip.addEventListener('focusin', () => tip.onShow());
            tip.addEventListener('focusout', () => tip.onHide());
            tip.addEventListener('keydown', event => {
                if (event.key === 'Escape') tip.onHide();
            });
            tip.addEventListener('click', event => {
                event.preventDefault();
                tip.onShow();
            });
        }
    }

    window.idskCaption = caption;
    window.idskHints = hints;
    window.idskHelp = help;

    // The form previews share validation and reset. Values never leave the browser.
    function preview(uses, fields, action, result, { setup, gap } = {}) {
        return {
            uses: uses + ', wje-button',
            gap,
            html: `
                <form class="demo-form pattern-form" autocomplete="off" novalidate>
                    <div class="pattern-group">
                        ${fields}
                        <p role="alert" hidden tabindex="-1"></p>
                    </div>
                    <div class="demo-row">
                        <wje-button type="submit" color="primary">${action}</wje-button>
                        <wje-button type="reset" fill="link" color="primary">Vymazať</wje-button>
                    </div>
                    <p class="pattern-result" role="status" hidden></p>
                </form>`,
            setup(root) {
                const form = root.querySelector('form');
                const error = form.querySelector('.pattern-group > [role="alert"]');
                const status = form.querySelector('[role="status"]');
                hints(form);
                function clear() {
                    status.hidden = true;
                    error.hidden = true;
                }
                for (const event of ['reset', 'input', 'wje-radio-group:change', 'wje-toggle:change', 'wje-select:change']) {
                    form.addEventListener(event, clear);
                }
                setup?.(form);
                form.addEventListener('submit', event => {
                    event.preventDefault();
                    clear();
                    const data = new FormData(form);
                    const invalid = [...form.querySelectorAll('wje-input, wje-textarea, wje-select, wje-radio-group, wje-checkbox[required]')]
                        .find(field => !field.disabled && (
                            (field.hasAttribute('required') && !data.get(field.name)?.trim()) ||
                            (field.matches('wje-input, wje-checkbox') && !field.checkValidity())
                        ));
                    const summary = invalid ? '' : result(data);
                    if (!summary) {
                        if (invalid?.matches('wje-input[invalid], wje-checkbox[invalid]')) {
                            invalid.focus();
                            return;
                        }
                        error.textContent = invalid?.getAttribute('message') || invalid?.getAttribute('message-valuemissing') ||
                            form.querySelector('[data-error]')?.dataset.error || 'Skontrolujte povinné polia.';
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
        <div class="pattern-field">
            ${caption('phone', 'Telefónne číslo', 'Zadajte vo formáte +421 XXX XXX XXX.')}
            <wje-input id="field-phone" name="phone" type="tel" variant="standard" aria-label="Telefónne číslo"
                aria-describedby="hint-phone" required pattern="[+]421( ?[0-9]{3}){3}" placeholder="Napr. +421 900 000 000"
                message="Zadajte predvoľbu +421 a deväť číslic telefónneho čísla."></wje-input>
        </div>
        <div class="pattern-field">
            ${caption('email', 'E-mail', 'Zadajte vo formáte meno@example.org.')}
            <wje-input id="field-email" name="email" type="email" variant="standard" aria-label="E-mail"
                aria-describedby="hint-email" required placeholder="Napr. jana@example.org"
                message="Uveďte e-mail v tvare jana@example.org."></wje-input>
        </div>`;

    function streetOptions(form) {
        const toggle = form.querySelector('wje-checkbox');
        const street = form.querySelector('[name="street"]');
        const house = form.querySelector('[name="house"]');
        const number = form.querySelector('[name="number"]');
        function change(withoutStreet) {
            for (const field of [street, house]) {
                field.hidden = withoutStreet;
                field.disabled = withoutStreet;
            }
            number.toggleAttribute('required', withoutStreet);
            form.querySelector('[for="building-number"] small').hidden = withoutStreet;
            form.querySelector('[for="building-number"] .pattern-required').hidden = !withoutStreet;
        }
        toggle.addEventListener('wje-toggle:change', () => change(toggle.checked));
        form.addEventListener('reset', () => change(false));
    }

    const agenda = [
        ['Matrika', 'Vydanie ďalšieho vyhotovenia matričného dokladu.', '#matrika', 'file-certificate'],
        ['Trvalý pobyt', 'Zmena adresy a potvrdenie o pobyte.', '#pobyt', 'home'],
        ['Parkovanie', 'Vybavenie rezidentskej karty pre vaše vozidlo.', '#parkovanie', 'car'],
        ['Odvoz odpadu', 'Termíny zvozu a výmena poškodenej nádoby.', '#odpad', 'trash'],
        ['Materské školy', 'Zápis detí a návšteva škôlky pred podaním prihlášky.', '#skolky', 'school'],
        ['Podnet pre mesto', 'Nahláste poruchu alebo navrhnite úpravu vo svojej ulici.', '#podnet', 'message-plus'],
        ['Podnety obyvateľov', 'Pozrite si, ktoré hlásenia už mesto vyriešilo.', '#podnety', 'list-check'],
        ['Návšteva úradu', 'Vyberte si oddelenie a voľný čas návštevy radnice.', '#idsk-3-06', 'calendar'],
        ['Úradné hodiny', 'Kedy sú otvorené pracoviská mestského úradu?', '#hodiny', 'clock'],
        ['Kontakt', 'Adresa a telefónne čísla klientskeho centra.', '#kontakt', 'phone'],
        ['Cesta na úrad', 'Prístup pešo aj autom počas opravy kamenného mosta.', '#idsk-2-11', 'map-pin'],
        ['Pomoc pri poruche', 'Aké údaje uviesť pri poškodení nádoby na odpad?', '#idsk-2-02', 'tools']
    ];

    const news = [
        ['Pešo na radnicu počas opravy mosta', 'Kým vymeníme zábradlie na moste, použite lávku pri knižnici. Cez park sa dostanete aj k bezbariérovému vchodu.', '#idsk-2-11', 'Doprava', 'lipovy-brod.webp'],
        ['Nahlasovanie porúch', 'Chýba v parku doska na lavičke alebo nesvieti lampa? Pošlite podnet priamo z miesta.', '#podnet', 'Verejný priestor', 'park.svg'],
        ['Na matriku po práci', 'V stredu nás zastihnete aj popoludní. Pozrite si, kedy prísť po kópiu dokladu.', '#idsk-2-09', 'Matrika', 'radnica.svg'],
        ['Výmena nádob', 'Pracovníci mesta opravia veko aj poškodené koliesko. Zistite, čo uviesť v hlásení.', '#idsk-2-02', 'Odpad', 'lipovy-brod.webp'],
        ['Termín bez čakania', 'Na vybrané pracoviská radnice si môžete vopred dohodnúť deň a čas návštevy.', '#idsk-3-06', 'Úrad', 'radnica.svg'],
        ['Zápis do škôlok', 'Pozrite si, ako vybrať materskú školu a ktoré doklady priložiť k žiadosti.', '#skolky', 'Vzdelávanie', 'park.svg'],
        ['Karta na parkovanie', 'Bývate v rezidentskej zóne? Zistite, čo potrebujete na vydanie parkovacej karty.', '#parkovanie', 'Doprava', 'lipovy-brod.webp'],
        ['Termíny zvozu', 'Vyberte si druh odpadu a skontrolujte, v ktorý deň vyložiť nádobu.', '#idsk-2-05', 'Odpad', 'park.svg'],
        ['Po presťahovaní', 'Po zmene adresy navštívte ohlasovňu pobytu. Pripravte si občiansky preukaz.', '#pobyt', 'Bývanie', 'radnica.svg'],
        ['Pomoc seniorom', 'Obyvatelia môžu požiadať o dovoz obedov aj opatrovanie v domácnosti.', '#pomoc', 'Sociálne služby', 'lipovy-brod.webp']
    ];

    function newsCard([title, text, href, subject, image], index) {
        return window.idskCards.newsCard(href.slice(1), title, text, image, '', '2026-03-' + (25 - index), subject);
    }

    function signpost([title, text, href, icon]) {
        return window.idskCards.signpost(href, title, text, icon);
    }

    function grid(title, description, items, render, wide, narrow) {
        return {
            uses: 'wje-card, wje-card-content, wje-checkbox, wje-pagination, wje-button, ' +
                (render === newsCard ? 'wje-img, wje-badge' : 'wje-icon'),
            html: () => `
                <div class="demo-row">
                    <wje-checkbox>Stránkovanie</wje-checkbox>
                    <wje-checkbox class="pattern-desktop">Vodorovné riadky</wje-checkbox>
                </div>
                <section class="pattern-section">
                    <div class="pattern-intro"><h2>${title}</h2><p class="lead">${description}</p></div>
                    <div class="services pattern-grid ${render === newsCard ? 'news-cards' : 'signposts'}">
                        ${items.map(render).join('')}
                    </div>
                    <div class="demo-row">
                        <wje-button fill="link" color="primary">Zobraziť viac</wje-button>
                        <div class="pattern-pages" hidden>
                            <wje-pagination total-items="${items.length}" show-page-size-options
                                page-size-options="${narrow},${wide}" page-size="${wide}"></wje-pagination>
                        </div>
                    </div>
                </section>`,
            setup(root) {
                const [paging, rows] = root.querySelectorAll('wje-checkbox');
                const grid = root.querySelector('.pattern-grid');
                const cards = [...grid.children];
                const more = root.querySelector('wje-button');
                const pager = root.querySelector('wje-pagination');
                const size = matchMedia('(max-width: 760px)').matches ? narrow : wide;
                pager.pageSize = size;
                let expanded = false;
                function update() {
                    const start = paging.checked ? pager.page * pager.pageSize : 0;
                    const count = paging.checked ? pager.pageSize : expanded ? items.length : size;
                    cards.forEach((card, i) => {
                        card.hidden = i < start || i >= start + count;
                        card.classList.toggle('pattern-first', i === start);
                    });
                    grid.classList.toggle('pattern-wide', rows.checked);
                    more.hidden = paging.checked;
                    more.textContent = expanded ? 'Zobraziť menej' : 'Zobraziť viac';
                    more.setAttribute('aria-expanded', expanded);
                    pager.parentElement.hidden = !paging.checked;
                }
                paging.addEventListener('wje-toggle:change', update);
                rows.addEventListener('wje-toggle:change', update);
                more.addEventListener('click', () => {
                    expanded = !expanded;
                    update();
                    if (expanded) cards[size].focus();
                });
                pager.addEventListener('wje-pagination:page-change', update);
                update();
            }
        };
    }

    const files = [
        ['Miesto podnetu', 'park.svg', 'Park (SVG, 9 kB)'],
        ['Budova úradu', 'radnica.svg', 'Radnica (SVG, 9 kB)'],
        ['Okolie mosta', 'lipovy-brod.webp', 'Most (WebP, 370 kB)']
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
            uses: 'wje-button, wje-icon',
            html: `
                <section class="pattern-section">
                    <div class="pattern-intro">
                        <h2>Poškodená nádoba na odpad</h2>
                        <p class="lead">Chýba na nádobe koliesko alebo sa nedá zatvoriť veko? Opravu nahláste technickým službám. Pri najbližšom zvoze pracovníci skontrolujú poškodenie a rozhodnú, či nádobu opravia alebo vymenia.</p>
                    </div>
                    <div class="demo-stack">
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
                    </div>
                </section>`
        },
        '2.03': {
            uses: 'wje-radio-group, wje-radio, wje-button, wje-icon',
            html: `
                <div class="demo-form pattern-form">
                    <section class="pattern-group">
                        <h2 tabindex="-1">Návšteva klientskeho centra</h2>
                        <p>Vyskúšajte si výber termínu. Ukážka nevytvára skutočnú rezerváciu.</p>
                        <wje-radio-group name="service" label="Čo potrebujete vybaviť?" value="Trvalý pobyt">
                            <wje-radio value="Trvalý pobyt">Trvalý pobyt</wje-radio>
                            <wje-radio value="Parkovanie">Parkovanie</wje-radio>
                            <wje-radio value="Matrika">Matrika</wje-radio>
                        </wje-radio-group>
                    </section>
                    <section class="pattern-group" hidden>
                        <h2 tabindex="-1">Výber termínu</h2>
                        <wje-radio-group name="time" label="Kedy vám vyhovuje návšteva?" value="pondelok o 9.00">
                            <wje-radio value="pondelok o 9.00">Pondelok o 9.00</wje-radio>
                            <wje-radio value="streda o 15.30">Streda o 15.30</wje-radio>
                            <wje-radio value="piatok o 10.00">Piatok o 10.00</wje-radio>
                        </wje-radio-group>
                    </section>
                    <section class="pattern-group" hidden>
                        <h2 tabindex="-1">Skontrolujte výber</h2>
                        <dl class="pattern-summary"><dt>Služba</dt><dd></dd><dt>Termín</dt><dd></dd></dl>
                    </section>
                    <div class="pattern-navigation">
                        <wje-button color="primary" fill="outline"><wje-icon slot="start" name="arrow-left"></wje-icon>Späť</wje-button>
                        <wje-button color="primary">Pokračovať<wje-icon slot="end" name="arrow-right"></wje-icon></wje-button>
                        <wje-button color="primary" hidden>Odoslať<wje-icon slot="end" name="send"></wje-icon></wje-button>
                    </div>
                    <p class="pattern-result" role="status" hidden></p>
                </div>`,
            setup(root) {
                const sections = root.querySelectorAll('section');
                const [previous, next, send] = root.querySelectorAll('wje-button');
                const status = root.querySelector('[role="status"]');
                const answers = root.querySelectorAll('wje-radio-group');
                const values = root.querySelectorAll('dd');
                let current = 0;
                function show(index) {
                    current = index;
                    sections.forEach((section, i) => section.hidden = i !== index);
                    next.hidden = index === sections.length - 1;
                    send.hidden = !next.hidden;
                    status.hidden = true;
                    answers.forEach((field, i) => values[i].textContent = field.value);
                    sections[index].querySelector('h2').focus();
                }
                previous.addEventListener('click', () => {
                    if (current) show(current - 1);
                    else location.hash = 'idsk-2-01';
                });
                next.addEventListener('click', () => show(current + 1));
                send.addEventListener('click', () => {
                    status.textContent = 'Výber v ukážke je potvrdený. ' + answers[0].value + ', ' + answers[1].value + '.';
                    status.hidden = false;
                });
            }
        },
        '2.04': preview('wje-radio-group, wje-radio, wje-tooltip, wje-icon', `
            <div class="pattern-intro">
                <h2 id="method">Ako si prevezmete potvrdenie? ${required} ${help('Potvrdenie o trvalom pobyte vydáva ohlasovňa.')}</h2>
                <p id="method-hint">Vyberte jeden spôsob prevzatia.</p>
            </div>
            <wje-radio-group aria-labelledby="method" aria-describedby="method-hint" name="delivery" required
                message-valuemissing="Vyberte jeden spôsob prevzatia.">
                <wje-radio value="desk">Osobne ${help('Vyzdvihnutie na prízemí radnice.')}</wje-radio>
                <wje-radio value="post">Poštou ${help('List pošleme na adresu pobytu.')}</wje-radio>
            </wje-radio-group>`, 'Zobraziť ďalší krok', data => ({
                desk: 'Príďte k okienku číslo 1 na prízemí radnice.',
                post: 'V ďalšom kroku skontrolujete ulicu, číslo domu a PSČ.'
            })[data.get('delivery')]),
        '2.05': preview('wje-checkbox, wje-tooltip, wje-icon', `
            <div class="pattern-intro">
                <h2 id="waste">Ktoré termíny odvozu vás zaujímajú? ${required} ${help('Termíny platia pre Lipovú ulicu.')}</h2>
                <p id="waste-hint">Môžete vybrať viac možností.</p>
            </div>
            <div class="pattern-group" role="group" aria-labelledby="waste" aria-describedby="waste-hint" data-error="Vyberte aspoň jeden druh odpadu.">
                <wje-checkbox name="waste" value="Papier v pondelok">Papier ${help('Modrá nádoba na papier a kartón.')}</wje-checkbox>
                <wje-checkbox name="waste" value="Plasty v stredu">Plasty a kovy ${help('Žltá nádoba na obaly a plechovky.')}</wje-checkbox>
            </div>`, 'Zobraziť termíny', data => data.getAll('waste').filter(value => value !== 'off').join('. '), {
                gap: 'Rozmer políčka sa dá nastaviť. Hrúbku jeho 1 px okraja WJ zatiaľ nesprístupňuje.'
            }),
        '2.06': preview('wje-input, wje-textarea, wje-select, wje-option, wje-tooltip, wje-icon', `
            <div class="pattern-intro">
                <h2>Podnet pre mesto ${help('V tejto ukážke sa nič neodosiela.')}</h2>
                <p>Popíšte, čo treba vo vašom okolí opraviť.</p>
            </div>
            <div class="pattern-field">
                ${caption('place', 'Miesto', 'Uveďte ulicu alebo orientačný bod.', 'Presnú adresu nemusíte poznať.')}
                <wje-input id="field-place" name="place" variant="standard" aria-label="Miesto" aria-describedby="hint-place"
                    required placeholder="Napr. pri knižnici" message-valuemissing="Uveďte miesto podnetu."></wje-input>
                <p>Pomôže aj číslo najbližšieho domu.</p>
            </div>
            <div class="pattern-field">
                ${caption('issue', 'Opis poruchy', 'Čo ste si na mieste všimli?', 'Stačí stručná veta o poškodení.')}
                <wje-textarea id="field-issue" name="issue" variant="standard" aria-label="Opis poruchy" aria-describedby="hint-issue"
                    rows="3" counter required message-valuemissing="Popíšte poruchu."></wje-textarea>
                <p>Do opisu nevkladajte osobné údaje.</p>
            </div>
            <div class="pattern-field">
                ${caption('area', 'Oblasť', 'Vyberte, čoho sa podnet týka.', 'Podľa oblasti určíme oddelenie.')}
                <wje-select id="field-area" name="area" variant="standard" aria-label="Oblasť" aria-describedby="hint-area"
                    required placeholder="Vyberte možnosť" message-valuemissing="Vyberte oblasť podnetu.">
                    <wje-option value="Osvetlenie">Osvetlenie</wje-option>
                    <wje-option value="Chodníky">Chodníky</wje-option>
                    <wje-option value="Zeleň">Zeleň</wje-option>
                    <wje-option value="Iné">Iné</wje-option>
                </wje-select>
                <p>Ak si nie ste istí, vyberte možnosť Iné.</p>
            </div>`, 'Skontrolovať podnet', data => [data.get('area'), data.get('place'), data.get('issue')].join(' · '), {
                setup(form) {
                    form.querySelector('wje-textarea').maxLength = 100;
                },
                gap: 'Počítadlo vo wje-textarea je pod poľom. Vo Figme je vo vnútri pri pravom dolnom okraji.'
            }),
        '2.07': preview('wje-checkbox, wje-select, wje-option, wje-input', `
            <h2>Adresa</h2>
            <wje-checkbox name="withoutStreet" value="yes">Moja adresa neobsahuje názov ulice</wje-checkbox>
            <wje-select name="country" variant="standard" label="Krajina" placeholder="Vyberte možnosť" required message-valuemissing="Vyberte krajinu.">
                <wje-option value="Slovensko">Slovensko</wje-option>
            </wje-select>
            <wje-select name="town" variant="standard" label="Obec" placeholder="Vyberte možnosť" required message-valuemissing="Vyberte obec.">
                <wje-option value="brod">Lipový Brod</wje-option>
                <wje-option value="luka">Dolná Lúka</wje-option>
                <wje-option value="haj">Zelený Háj</wje-option>
            </wje-select>
            <wje-input name="street" variant="standard" label="Ulica" required placeholder="Napr. Hlavná" message-valuemissing="Doplňte ulicu."></wje-input>
            <div class="pattern-pair">
                <div class="pattern-field">
                    <label for="building-number">Súpisné číslo <small>(nepovinné)</small><span class="pattern-required" aria-hidden="true" hidden>*</span></label>
                    <wje-input id="building-number" name="number" variant="standard" aria-label="Súpisné číslo" placeholder="Napr. 45" message-valuemissing="Doplňte súpisné číslo."></wje-input>
                </div>
                <wje-input name="house" variant="standard" label="Orientačné číslo" required placeholder="Napr. 12" message-valuemissing="Doplňte orientačné číslo."></wje-input>
            </div>
            <wje-input name="postcode" variant="standard" label="PSČ" required placeholder="Napr. 901 11" maxlength="6"
                pattern="[0-9]{3} ?[0-9]{2}" message="Zadajte päť číslic PSČ, napríklad 123 45."></wje-input>`,
            'Skontrolovať adresu', data => {
                const town = { brod: 'Lipový Brod', luka: 'Dolná Lúka', haj: 'Zelený Háj' }[data.get('town')];
                const number = [data.get('number'), data.get('house')].filter(Boolean).join('/');
                const street = data.get('withoutStreet') === 'yes' ? town : data.get('street');
                return `${street} ${number}, ${data.get('postcode')} ${town}, ${data.get('country')}`;
            }, {
                setup: streetOptions,
                gap: 'Vo wje-select má zvolená hodnota aj zástupný text pevnú veľkosť 14 px. Predloha používa 19 px na počítači a 16 px na mobile.'
            }),
        '2.08': preview('wje-input', `
            <h2>Kontaktné údaje</h2>
            ${contacts}`, 'Skontrolovať kontakt', data => [data.get('phone'), data.get('email')].join(' · ')),
        '2.09': {
            uses: 'wje-accordion, wje-accordion-item, wje-badge, wje-button, wje-icon',
            html: `
                <section class="pattern-group pattern-accordions">
                    <div class="pattern-heading">
                        <div class="pattern-intro">
                            <h2>Pred návštevou matriky</h2>
                            <p>Zistite, kam prísť po doklad a ako si dohodnúť termín obradu.</p>
                        </div>
                        <wje-button fill="link" color="primary" aria-controls="office-questions" aria-expanded="false">
                            <span>Otvoriť všetko</span>
                            <wje-icon slot="end" name="selector"></wje-icon>
                        </wje-button>
                    </div>
                    <wje-accordion id="office-questions" multiple>
                        <wje-accordion-item>
                            <div slot="headline">
                                <strong>Kde si vyzdvihnem doklad?</strong>
                                <div class="demo-row city-tags"><wje-badge color="primary" data-tone="blue">Matrika</wje-badge><wje-badge color="success" data-tone="green">Osobne</wje-badge></div>
                                <p>Matričné doklady vydávame v pracovných dňoch okrem štvrtka. V stredu môžete prísť aj po práci.</p>
                            </div>
                            <wje-icon slot="toggle" name="chevron-down"></wje-icon>
                            <div slot="content">
                                <p>Príďte na prvé poschodie radnice do miestnosti číslo 12. Výťah nájdete za informačným pultom.</p>
                                <p>V stredu je matrika otvorená do 17.00. Pri preberaní dokladu predložte občiansky preukaz.</p>
                                <a href="#hodiny">Úradné hodiny</a>
                            </div>
                        </wje-accordion-item>
                        <wje-accordion-item>
                            <div slot="headline">
                                <strong>Ako si dohodnem termín sobáša?</strong>
                                <div class="demo-row city-tags"><wje-badge color="primary" data-tone="blue">Sobáše</wje-badge><wje-badge color="warning" data-tone="yellow">Dohodnúť vopred</wje-badge></div>
                                <p>Pripravte si dva možné termíny a na matrike si overte, či je obradná sieň voľná.</p>
                            </div>
                            <wje-icon slot="toggle" name="chevron-down"></wje-icon>
                            <div slot="content">
                                <p>Pri prvej návšteve sa dohodnete na mieste obradu a dostanete zoznam potrebných dokladov.</p>
                                <p>Ak chcete mať obrad mimo radnice, prineste aj adresu vybraného miesta.</p>
                                <a href="#matrika">Služby matriky</a>
                            </div>
                        </wje-accordion-item>
                    </wje-accordion>
                </section>`,
            setup(root) {
                const button = root.querySelector('wje-button');
                const items = [...root.querySelectorAll('wje-accordion-item')];
                const allOpen = () => items.every(item => item.classList.contains('expanded'));
                function update() {
                    const open = allOpen();
                    button.querySelector('span').textContent = open ? 'Zatvoriť všetko' : 'Otvoriť všetko';
                    button.querySelector('wje-icon').name = open ? 'chevrons-down-up' : 'selector';
                    button.setAttribute('aria-expanded', open);
                }
                button.addEventListener('click', () => {
                    const collapse = allOpen();
                    for (const item of items) collapse ? item.collapse() : item.expand();
                    update();
                });
                for (const event of ['wje-accordion-item:open', 'wje-accordion-item:close']) {
                    root.addEventListener(event, () => queueMicrotask(update));
                }
            }
        },
        '2.10': {
            uses: 'wje-img, wje-button',
            html: `
                <section class="pattern-section pattern-media pattern-hero">
                    <div>
                        <h2>Vitajte v Lipovom Brode</h2>
                        <p class="lead">Presťahovali ste sa k nám? Pomôžeme vám s prihlásením pobytu aj s prvou návštevou radnice.</p>
                        <p>Pozrite si, ktoré doklady budete potrebovať a kde vybavíte parkovaciu kartu či odvoz odpadu.</p>
                        <div class="demo-row">
                            <wje-button color="primary" href="#pobyt">Prihlásiť pobyt</wje-button>
                            <wje-button color="primary" fill="link" href="#sluzby">Služby</wje-button>
                        </div>
                    </div>
                    <wje-img src="./assets/lipovy-brod.webp" no-lazy alt="Radnica a kamenný most v Lipovom Brode"></wje-img>
                </section>`
        },
        '2.11': {
            uses: 'wje-img, wje-button, wje-icon, wje-checkbox',
            html: `
                <wje-checkbox class="pattern-desktop">Vymeniť strany obrázkov</wje-checkbox>
                <section class="pattern-section pattern-media">
                    <div>
                        <h2>Pešo na radnicu</h2>
                        <p class="lead">Chodník na kamennom moste je počas opravy uzavretý. Od stanice prejdite cez lávku pri knižnici.</p>
                        <p>Za lávkou odbočte do parku. Hlavná cesta medzi lipami vás privedie k bezbariérovému vchodu do radnice.</p>
                        <div class="demo-row"><a href="#kontakt">Adresa a kontakt na úrad</a></div>
                    </div>
                    <wje-img no-lazy src="./assets/park.svg" alt="Chodník popri rieke s výhľadom na most"></wje-img>
                </section>
                <section class="pattern-section pattern-media">
                    <wje-img no-lazy src="./assets/radnica.svg" alt="Radnica s hodinami na Lipovom námestí"></wje-img>
                    <div>
                        <h2>Prichádzate autom?</h2>
                        <p class="lead">Parkovisko za radnicou je prístupné z Lipovej ulice. Na vjazde odbočte vpravo za knižnicou.</p>
                        <p>Miesta pre ľudí so zdravotným znevýhodnením sú pri bočnom vstupe. Výťah nájdete za informačným pultom.</p>
                        <div class="demo-row">
                            <wje-button color="primary" fill="outline" href="#parkovanie"><wje-icon slot="start" name="car"></wje-icon>Parkovanie</wje-button>
                            <wje-button color="primary" fill="link" href="#hodiny"><wje-icon slot="start" name="clock"></wje-icon>Hodiny</wje-button>
                        </div>
                    </div>
                </section>`,
            setup(root) {
                root.querySelector('wje-checkbox').addEventListener('wje-toggle:change', () => {
                    for (const section of root.querySelectorAll('section')) section.append(section.firstElementChild);
                });
            }
        },
        '2.12': {
            uses: 'wje-icon',
            html: `
                <section class="pattern-section pattern-links">
                    <div>
                        <h2>Ako vznikol mestský portál</h2>
                        <p class="lead">Pozrite si, ako sme prepojili webové komponenty WJ Elements so štýlmi IDSK 3.2.</p>
                        <a href="#styly">Farby, písmo a ikony</a>
                    </div>
                    <ul>
                        ${[
                            ['Dizajn manuál IDSK', 'https://idsk.gov.sk/'],
                            ['IDSK 3.2.0 vo Figme', 'https://www.figma.com/community/file/1715011944034601606/idsk-3-2-0'],
                            ['Dokumentácia WJ Elements', 'https://elements.webjet.sk/'],
                            ['Zdrojový kód portálu', 'https://github.com/lencys/wj-elements-idsk'],
                            ['Štýly témy v súbore idsk.css', 'https://github.com/lencys/wj-elements-idsk/blob/main/idsk.css']
                        ].map(([label, href]) => `<li><a href="${href}">${label} <wje-icon name="external-link" aria-hidden="true"></wje-icon></a></li>`).join('')}
                    </ul>
                </section>`
        },
        '2.13': grid('Oznamy mesta', 'Čo sa mení v uliciach Lipového Brodu? Prečítajte si, kadiaľ vedie obchádzka počas opravy mosta, kedy prísť na úrad a ako nahlásiť poruchu vo svojom okolí.', news, newsCard, 7, 3),
        '2.14': grid('Služby mesta', 'Vyberte, čo potrebujete vybaviť. Pri každej službe nájdete ďalší postup, potrebné doklady alebo kontakt na pracovisko, ktoré vám pomôže.', agenda, signpost, 8, 4),
        '2.15': {
            uses: 'wje-divider, wje-input, wje-checkbox, wje-button, wje-icon',
            html: `
                <section class="pattern-section pattern-summary-section">
                    <div class="pattern-intro">
                        <h2>Zhrnutie</h2>
                        <p class="lead">Skontrolujte údaje a prílohy vzorového podnetu o poškodenej lavičke.</p>
                    </div>
                    <div>
                        <div data-summary>
                            <div class="pattern-heading">
                                <h3>Kontaktné údaje</h3>
                                <wje-button fill="link" color="primary" label="Upraviť kontakt">Upraviť</wje-button>
                            </div>
                            <dl class="pattern-summary">
                                <dt>Meno a priezvisko</dt><dd>Jana Lipová</dd>
                                <dt>Telefón</dt><dd>+421 900 000 000</dd>
                                <dt>E-mail</dt><dd>jana@example.org</dd>
                            </dl>
                        </div>
                        <form class="demo-form pattern-form" autocomplete="off" novalidate hidden>
                            <h3>Upraviť kontakt</h3>
                            <wje-input name="person" label="Meno a priezvisko" variant="standard" required message="Vyplňte meno a priezvisko."></wje-input>
                            ${contacts}
                            <div class="demo-row">
                                <wje-button type="submit" color="primary">Uložiť kontakt</wje-button>
                                <wje-button type="button" fill="link" color="primary">Zrušiť</wje-button>
                            </div>
                            <p role="alert" hidden></p>
                        </form>
                    </div>
                    <wje-divider></wje-divider>
                    <div>
                        <div data-summary>
                            <div class="pattern-heading">
                                <h3>Prílohy</h3>
                                <wje-button fill="link" color="primary" label="Upraviť prílohy">Upraviť</wje-button>
                            </div>
                            <dl class="pattern-summary">
                                ${files.map(([label, file, name]) => `<dt>${label}</dt>
                                    <dd><a href="./assets/${file}" download><wje-icon name="download" aria-hidden="true"></wje-icon> ${name}</a></dd>`).join('')}
                            </dl>
                            <p hidden>Bez prílohy</p>
                        </div>
                        <form class="demo-form pattern-form" hidden>
                            <h3>Vyberte prílohy podnetu</h3>
                            ${files.map(([label, file, name]) => `<wje-checkbox name="file" value="${file}" checked>${label} · ${name}</wje-checkbox>`).join('')}
                            <div class="demo-row">
                                <wje-button type="submit" color="primary">Uložiť prílohy</wje-button>
                                <wje-button type="button" fill="link" color="primary">Zrušiť</wje-button>
                            </div>
                        </form>
                    </div>
                    <p role="status" hidden></p>
                </section>`,
            setup(root) {
                const status = root.querySelector('[role="status"]');
                for (const summary of root.querySelectorAll('[data-summary]')) {
                    const values = summary.querySelectorAll('dd');
                    const edit = summary.querySelector('wje-button');
                    const form = summary.nextElementSibling;
                    const fields = [...form.querySelectorAll('wje-input, wje-checkbox')];
                    const error = form.querySelector('[role="alert"]');
                    const empty = summary.querySelector('p');
                    function close() {
                        form.hidden = true;
                        summary.hidden = false;
                        edit.focus();
                    }
                    edit.addEventListener('click', () => {
                        form.reset();
                        fields.forEach((field, i) => {
                            if (field.matches('wje-checkbox')) field.checked = !values[i].hidden;
                            else field.value = values[i].textContent;
                        });
                        summary.hidden = true;
                        if (error) error.hidden = true;
                        status.hidden = true;
                        form.hidden = false;
                        fields[0].focus();
                    });
                    form.querySelector('[type="button"]').addEventListener('click', close);
                    form.addEventListener('submit', event => {
                        event.preventDefault();
                        const invalid = fields.find(field => field.matches('wje-input') && (!field.value.trim() || !field.checkValidity()));
                        if (invalid) {
                            error.textContent = invalid.getAttribute('message');
                            error.hidden = invalid.hasAttribute('invalid');
                            invalid.focus();
                            return;
                        }
                        fields.forEach((field, i) => {
                            if (field.matches('wje-checkbox')) {
                                values[i].previousElementSibling.hidden = !field.checked;
                                values[i].hidden = !field.checked;
                            } else values[i].textContent = field.value.trim();
                        });
                        if (empty) empty.hidden = fields.some(field => field.checked);
                        close();
                        status.textContent = empty ? 'Prílohy v ukážke sú upravené.' : 'Kontakt v ukážke je upravený.';
                        status.hidden = false;
                    });
                }
            }
        },
        '2.16': preview('wje-checkbox', `
            <wje-checkbox name="confirmed" value="yes" required message-valuemissing="Pred potvrdením označte, že ste skontrolovali údaje.">
                <span>Skontroloval som údaje o poškodení lavičky a potvrdzujem ich správnosť. Rozumiem, že v tejto ukážke sa podnet mestu neodošle.</span>
                ${required}
                <div slot="error" role="alert"></div>
            </wje-checkbox>`, 'Potvrdiť vyhlásenie', data => data.get('confirmed') === 'yes' && 'Vyhlásenie ste potvrdili iba v tejto ukážke.', {
                gap: 'Pri viacriadkovom texte je políčko vo wje-checkbox zarovnané na stred. Predloha ho zarovnáva k prvému riadku.'
            })
    });
})();
