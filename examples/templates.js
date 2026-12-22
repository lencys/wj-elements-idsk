(() => {
    const visit = {};
    const timeSlots = { morning: 'Pondelok o 9.00', afternoon: 'Streda o 16.30' };
    const desks = { registry: 'Matrika', taxes: 'Miestne dane', parking: 'Parkovanie' };

    function steps(number) {
        return `<idsk-stepper current="${number}">
            <a href="#idsk-3-06">Údaje o návšteve</a>
            <a href="#idsk-3-07">Sprievod na úrade</a>
            <a href="#idsk-3-08">Zhrnutie</a>
        </idsk-stepper>`;
    }

    function notice(title, message, type = 'info') {
        return `<idsk-notification-banner type="${type}"><h2>${title}</h2>${message}</idsk-notification-banner>`;
    }

    const mandatory = '<p class="mandatory">Povinné polia sú označené hviezdičkou (<strong>*</strong>)</p>';

    function startAgain() {
        for (const key of Object.keys(visit)) delete visit[key];
        location.hash = 'idsk-3-06';
    }

    Object.assign(window.idskPages, {
        '3.01': {
            uses: 'wje-sliding-container, wje-menu, wje-input, wje-button',
            html: `<div class="demo-stack">
                <p class="lead">Na malej obrazovke otvoríte rovnaké menu aj z hlavičky mesta. Vyskúšajte si obe verzie a zavretie klávesom Escape.</p>
                <div class="demo-row">
                    <wje-button color="primary"><wje-icon slot="start" name="menu-2"></wje-icon>Menu pre návštevníka</wje-button>
                    <wje-button color="primary" fill="outline"><wje-icon slot="start" name="user"></wje-icon>Menu s profilom</wje-button>
                </div>
            </div>`,
            setup(root) {
                for (const button of root.querySelectorAll('wje-button')) {
                    button.onclick = () => openMenu(button, button.hasAttribute('fill'));
                }
            }
        },
        '3.02': {
            title: 'Meno a priezvisko',
            uses: 'idsk-title-fields, wje-select, wje-option, wje-input, wje-button',
            html: `<form class="demo-form" autocomplete="off">
                <p class="lead">Ak používate viac titulov, vyberte každý z nich v samostatnom poli. Použite vymyslené meno.</p>
                <idsk-title-fields position="pred"></idsk-title-fields>
                <wje-input variant="standard" label="Meno" name="first" value="Jana"></wje-input>
                <wje-input variant="standard" label="Priezvisko" name="last" value="Lipová"></wje-input>
                <idsk-title-fields position="za"></idsk-title-fields>
                <div class="pattern-navigation">
                    <wje-button color="primary" fill="outline" href="#sablony"><wje-icon name="arrow-left" slot="start"></wje-icon>Späť</wje-button>
                    <wje-button color="primary" type="submit">Zobraziť celé meno</wje-button>
                </div>
                <p role="status"></p>
            </form>`,
            setup(root) {
                const form = root.querySelector('form');
                const status = root.querySelector('[role="status"]');
                const [before, after] = root.querySelectorAll('idsk-title-fields');
                for (const event of ['change', 'wje-input:input']) {
                    form.addEventListener(event, () => status.textContent = '');
                }
                form.onsubmit = event => {
                    event.preventDefault();
                    const names = [...form.querySelectorAll('wje-input[name]')].map(field => field.value.trim());
                    const name = [...before.value, ...names].filter(Boolean).join(' ');
                    status.textContent = names.some(Boolean) ? [name, ...after.value].join(', ') : 'Zadajte meno.';
                };
            }
        },
        '3.03': {
            uses: 'wje-checkbox, wje-button',
            html: `<form class="demo-form">
                <p class="lead">Vyberte, ktoré súbory cookies môže mestský portál používať. V tejto ukážke sa voľba uchová iba do obnovenia stránky. Do prehliadača neukladáme žiadne cookies a návštevnosť nemeriame.</p>
                ${mandatory}
                <section>
                    <h2>Nevyhnutné súbory cookies <span class="required-mark">*</span></h2>
                    <p id="necessary-help">Tieto súbory umožňujú základné fungovanie portálu. Napríklad pri rezervácii termínu si vďaka nim portál zapamätá, ktoré oddelenie ste si vybrali v prvom kroku. Počas vypĺňania žiadosti tak nemusíte svoju voľbu opakovať.</p>
                    <wje-checkbox checked disabled aria-describedby="necessary-help">Prijať zber nevyhnutných súborov cookies</wje-checkbox>
                </section>
                <section>
                    <h2>Analytické súbory cookies <small>(nepovinné)</small></h2>
                    <p id="analytics-help">Pomáhajú nám zistiť, ktoré služby návštevníci hľadajú najčastejšie a kde pri vybavovaní žiadosti narazia na problém. Môžeme napríklad sledovať, koľko ľudí otvorí formulár na nahlásenie poruchy a koľkým sa ho podarí dokončiť. Ak veľa návštevníkov skončí pri pridávaní prílohy, vieme, že treba spresniť pokyny na nahratie súboru.</p>
                    <wje-checkbox name="analytics" aria-describedby="analytics-help">Prijať zber analytických súborov cookies</wje-checkbox>
                </section>
                <section>
                    <h2>Preferenčné súbory cookies <small>(nepovinné)</small></h2>
                    <p id="preferences-help">Umožňujú zapamätať si jazyk portálu alebo zvolený spôsob zobrazenia aktualít. Ak si napríklad na mobile vyberiete zjednodušené karty bez obrázkov, pri ďalšej návšteve sa môžu zobraziť rovnako. Bez týchto súborov si nastavenia vyberiete pri každej návšteve.</p>
                    <wje-checkbox name="preferences" aria-describedby="preferences-help">Prijať zber preferenčných súborov cookies</wje-checkbox>
                </section>
                <wje-button type="submit" color="primary"><wje-icon name="device-floppy" slot="start"></wje-icon>Uložiť nastavenia</wje-button>
                <p role="status"></p>
            </form>`,
            setup(root) {
                const choices = root.querySelectorAll('wje-checkbox[name]');
                for (const choice of choices) choice.checked = idskCookies[choice.getAttribute('name')];
                root.querySelector('form').onsubmit = event => {
                    event.preventDefault();
                    for (const choice of choices) idskCookies[choice.getAttribute('name')] = choice.checked;
                    root.querySelector('[role="status"]').textContent = 'Nastavenia sme uložili pre túto ukážku.';
                };
            }
        },
        '3.04': {
            full: true,
            uses: 'idsk-notification-banner, wje-icon, wje-button',
            html: `<section class="wrap visit-result">
                <wje-icon class="result-icon" name="x" aria-hidden="true"></wje-icon>
                <h1 tabindex="-1">Stránka sa nenašla <span>(Chyba 404)</span></h1>
                <p class="lead">Stránka, ktorú hľadáte, neexistuje, bola presunutá alebo ste zadali <span class="portal-tip">nesprávnu adresu.</span><span class="service-tip">nesprávne údaje.</span></p>
                ${notice('Odporúčané akcie', `<ul>
                    <li class="portal-tip">Skontrolujte, či je adresa stránky napísaná správne.</li>
                    <li class="portal-tip">Vráťte sa na predošlú stránku odkiaľ ste prišli.</li>
                    <li class="portal-tip">Prejdite na domovskú stránku.</li>
                    <li class="portal-tip">Použite vyhľadávanie.</li>
                    <li class="service-tip">Vráťte sa na predošlý krok odkiaľ ste prišli.</li>
                    <li class="service-tip">Začnite službu odznova.</li>
                    <li>Ak ste sa sem dostali cez odkaz v službe, oznámte nám chybu.</li>
                </ul>`)}
                <div class="demo-row result-actions">
                    <wje-button class="portal-tip" color="primary" data-back><wje-icon name="arrow-left" slot="start"></wje-icon>Späť na predošlú stránku</wje-button>
                    <wje-button class="portal-tip" color="primary" fill="outline" href="#idsk-3-09"><wje-icon name="home" filled slot="start"></wje-icon>Prejsť na domovskú stránku</wje-button>
                    <wje-button class="portal-tip" color="primary" fill="outline" href="#hladat"><wje-icon name="search" slot="start"></wje-icon>Použiť vyhľadávanie</wje-button>
                    <wje-button class="service-tip" color="primary" href="#idsk-3-07"><wje-icon name="arrow-left" slot="start"></wje-icon>Späť na predošlý krok</wje-button>
                    <wje-button class="service-tip" color="primary" fill="outline" data-restart><wje-icon name="refresh" slot="start"></wje-icon>Začať odznova</wje-button>
                    <wje-button color="danger" fill="link" data-report-problem><wje-icon slot="start" name="bug" filled></wje-icon>Nahlásiť problém</wje-button>
                </div>
            </section>`,
            setup(root) {
                root.querySelector('[data-restart]').onclick = startAgain;
                root.querySelector('[data-back]').onclick = () => {
                    location.hash = previousRoute || 'idsk-3-09';
                };
                root.querySelector('[data-report-problem]').onclick = () => document.querySelector('#feedback').showReport();
            }
        },
        '3.05': {
            full: true,
            uses: 'wje-img, wje-icon, wje-card, wje-badge, wje-button, idsk-notification-banner',
            html: `<section class="wrap visit-result">
                <wje-icon class="result-icon" name="check" aria-hidden="true"></wje-icon>
                <h1 tabindex="-1">Rezerváciu ste úspešne odoslali</h1>
                <div class="visit-receipt">
                    <p><strong data-booking></strong></p>
                    <p>Ide o ukážku. Skutočný termín sa nevytvoril. <a href="#idsk-3-08">Pozrieť zhrnutie</a></p>
                    <p>Číslo ukážkovej rezervácie je <strong>LB-2026-042</strong>.</p>
                </div>
                ${notice('Čo bude nasledovať?', '<p>Príďte na úrad päť minút pred termínom. Pri informačnom pulte oproti hlavnému vchodu uveďte číslo rezervácie. Pracovník úradu vás nasmeruje do správnej miestnosti.</p><a href="#hodiny">Úradné hodiny</a>')}
                <section class="demo-stack">
                    <h2>Nadväzujúce služby</h2>
                    <div class="demo-grid catalog-start">
                        ${[
                            ['parkovanie', 'Parkovanie', 'Krátkodobé parkovanie nájdete za úradom. Prečítajte si, ako zaplatiť za státie a kde sú vyhradené miesta pri vstupe z parku.', 'radnica.svg', 'Doprava', 'Osobne'],
                            ['matrika', 'Matrika', 'Potrebujete ďalší rovnopis rodného listu? Overte si, ktoré doklady si máte priniesť a kde na prvom poschodí nájdete matriku.', 'lipovy-brod.webp', 'Doklady', 'Osobne'],
                            ['podnet', 'Podnet pre mesto', 'Narazili ste cestou na úrad na prekážku? Opíšte, čo sa stalo a kde. K podnetu môžete pridať aj fotografiu miesta.', 'park.svg', 'Podnety', 'Online']
                        ].map(([id, title, text, image, category, channel]) => `<a href="#${id}"><wje-card>
                            <wje-img no-lazy src="./assets/${image}" alt=""></wje-img>
                            <wje-card-content>
                                <h3>${title}</h3>
                                <p>${text}</p>
                                <div class="demo-row city-tags">
                                    <wje-badge data-tone="blue">${category}</wje-badge>
                                    <wje-badge data-tone="green">${channel}</wje-badge>
                                </div>
                            </wje-card-content>
                        </wje-card></a>`).join('')}
                    </div>
                </section>
                <section class="demo-stack">
                    <h2>V prípade otázok kontaktujte</h2>
                    <wje-card><wje-card-content><div class="demo-row visit-contact">
                        <wje-img no-lazy src="./assets/radnica.svg" alt=""></wje-img>
                        <div>
                            <h3>Mestský úrad Lipový Brod</h3>
                            <p>Lipové námestie 1, Lipový Brod<br><a href="#kontakt">Adresa a kontaktné údaje</a></p>
                        </div>
                        <wje-button color="primary" fill="outline" data-restart>Nová rezervácia</wje-button>
                    </div></wje-card-content></wje-card>
                </section>
            </section>`,
            setup(root) {
                root.querySelector('[data-booking]').textContent = [desks[visit.desk] || desks.registry, timeSlots[visit.time] || timeSlots.morning].join(' · ');
                root.querySelector('[data-restart]').onclick = startAgain;
            }
        },
        '3.06': {
            full: true,
            title: 'Rezervácia návštevy',
            uses: 'idsk-error-summary, idsk-notification-banner, idsk-stepper, wje-radio-group, wje-divider, wje-input, wje-checkbox, wje-select, wje-textarea, wje-file-upload, wje-icon',
            html: `<form class="wrap demo-stack visit-form" autocomplete="off" novalidate>
                ${steps(1)}
                <div class="pattern-intro">
                    <h1 tabindex="-1">Rezervácia návštevy</h1>
                    <p class="lead">Vyberte si oddelenie a termín. Ak potrebujete sprievod, v ďalšom kroku doplníte jeho meno.</p>
                </div>
                ${mandatory}
                ${notice('Skúšobná rezervácia', '<p>Použite vymyslené údaje. Rezerváciu si môžete vyskúšať vrátane kontroly a odoslania. Údaje zostanú v tejto karte do obnovenia stránky.</p><a href="#hodiny">Úradné hodiny</a>')}
                <idsk-error-summary role="alert" hidden tabindex="-1"></idsk-error-summary>
                <wje-radio-group id="visit-time" name="time" required label="Kedy chcete prísť?" message-valuemissing="Vyberte termín návštevy.">
                    ${Object.entries(timeSlots).map(([key,label]) => `<wje-radio value="${key}">${label}</wje-radio>`).join('')}
                </wje-radio-group>
                <fieldset class="pattern-options">
                    <legend>Čo budete na úrade potrebovať? ${idskHelp('Vyberte všetky možnosti, ktoré sa vás týkajú.')}</legend>
                    <wje-checkbox name="companion">Prídem so sprievodom</wje-checkbox>
                    <wje-checkbox name="access">Potrebujem bezbariérový vstup</wje-checkbox>
                </fieldset>
                <section class="demo-stack visit-fields">
                    <div class="pattern-caption"><h2>Údaje o návšteve</h2>${idskHelp('Meno a oddelenie sú potrebné na rezerváciu termínu.')}</div>
                    <wje-input name="person" id="visit-person" label="Meno a priezvisko" variant="standard" required placeholder="Napr. Jana Lipová" maxlength="80" message-valuemissing="Zadajte meno a priezvisko."></wje-input>
                    <wje-textarea name="note" variant="standard" label="Poznámka (nepovinné)" rows="3" counter placeholder="Čo potrebujete vybaviť?"></wje-textarea>
                    <wje-select name="desk" id="visit-desk" label="Oddelenie" required variant="standard" placeholder="Vyberte oddelenie">
                        <wje-icon slot="status-icon" name="alert-triangle" filled aria-hidden="true"></wje-icon>
                        ${Object.entries(desks).map(([key,label]) => `<wje-option value="${key}">${label}</wje-option>`).join('')}
                    </wje-select>
                </section>
                <div data-photo>${idskPages['1.11'].html}</div>
                <wje-divider></wje-divider>
                <wje-checkbox name="declaration" id="visit-declaration" required>Potvrdzujem, že som použil iba vymyslené údaje. <span class="required-mark" aria-hidden="true">*</span></wje-checkbox>
                <div class="pattern-navigation visit-actions">
                    <wje-button color="primary" fill="outline" href="#idsk-3-09"><wje-icon name="arrow-left" slot="start"></wje-icon>Späť</wje-button>
                    <wje-button color="primary" type="submit">Pokračovať<wje-icon name="arrow-right" slot="end"></wje-icon></wje-button>
                </div>
            </form>`,
            setup(root) {
                const form = root.querySelector('form');
                form.querySelector('wje-textarea').maxLength = 300;
                idskHints(form);
                root.querySelector('#photo-label').textContent = 'Fotografia k návšteve (nepovinné)';
                idskPages['1.11'].setup(root.querySelector('[data-photo]'), visit);
                const fields = Object.fromEntries([...form.querySelectorAll('[name]:not(wje-icon)')].map(field => [field.getAttribute('name'), field]));
                for (const [name, field] of Object.entries(fields)) {
                    if (visit[name] == null) continue;
                    if (field.matches('wje-checkbox')) field.checked = visit[name];
                    else if (name === 'desk') field.selectOption(visit.desk, true);
                    else field.value = visit[name];
                }
                form.onsubmit = event => {
                    event.preventDefault();
                    const errors = form.querySelector('idsk-error-summary');
                    const problems = [];
                    if (!fields.time.checkValidity()) problems.push([fields.time, 'Vyberte termín návštevy.']);
                    if (!fields.person.checkValidity() || !fields.person.value.trim()) problems.push([fields.person, 'Zadajte meno a priezvisko.']);
                    if (!desks[fields.desk.value?.[0]]) problems.push([fields.desk, 'Vyberte oddelenie.']);
                    if (!fields.declaration.checked) problems.push([fields.declaration, 'Potvrďte použitie vymyslených údajov.']);
                    errors.show(problems);
                    if (problems.length) return;
                    visit.access = fields.access.checked;
                    visit.declaration = fields.declaration.checked;
                    visit.desk = fields.desk.value[0];
                    visit.time = fields.time.value;
                    visit.person = fields.person.value.trim();
                    visit.note = fields.note.value.trim();
                    visit.companion = fields.companion.checked;
                    if (!visit.companion) delete visit.guest;
                    location.hash = 'idsk-3-07';
                };
            }
        },
        '3.07': {
            full: true,
            title: 'Sprievod na úrade',
            uses: 'idsk-stepper, wje-input, idsk-notification-banner, wje-button',
            html: () => `<form class="wrap demo-stack visit-form" autocomplete="off" novalidate>
                ${steps(2)}
                <div class="pattern-intro">
                    <h1 tabindex="-1">Sprievod na úrade</h1>
                    <p class="lead">Ak prídete s ďalšou osobou, rezervujeme miesto aj pre ňu. Do rezervácie stačí doplniť jej meno. Ak prídete sami, môžete prejsť rovno na kontrolu údajov.</p>
                </div>
                ${mandatory}
                ${visit.companion ? `<wje-input name="guest" label="Meno sprevádzajúcej osoby" variant="standard" maxlength="80" required message-valuemissing="Zadajte meno sprevádzajúcej osoby."></wje-input>` :
                    notice('Doplňte údaje v predchádzajúcich krokoch', '<p>Pole na zadanie mena sa zobrazí po výbere možnosti „Prídem so sprievodom“ v predchádzajúcom kroku. Výber môžete zmeniť tlačidlom Späť.</p>', 'warning')}
                <div class="pattern-navigation visit-actions">
                    <wje-button color="primary" fill="outline" href="#idsk-3-06"><wje-icon name="arrow-left" slot="start"></wje-icon>Späť</wje-button>
                    <wje-button color="primary" type="submit">Pokračovať<wje-icon name="arrow-right" slot="end"></wje-icon></wje-button>
                </div>
                <p role="alert" hidden>Zadajte meno sprevádzajúcej osoby.</p>
            </form>`,
            setup(root) {
                const guest = root.querySelector('wje-input');
                if (guest && visit.guest) guest.value = visit.guest;
                root.querySelector('form').onsubmit = event => {
                    event.preventDefault();
                    if (guest) {
                        if (!guest.checkValidity() || !guest.value.trim()) {
                            root.querySelector('[role="alert"]').hidden = false;
                            guest.focus();
                            return;
                        }
                        visit.guest = guest.value.trim();
                    }
                    location.hash = 'idsk-3-08';
                };
            }
        },
        '3.08': {
            full: true,
            title: 'Zhrnutie',
            uses: 'idsk-stepper, wje-button, wje-icon',
            html: `<form class="wrap demo-stack visit-form visit-summary">
                ${steps(3)}
                <div class="pattern-intro">
                    <h1 tabindex="-1">Zhrnutie</h1>
                    <p class="lead">Skontrolujte údaje pred odoslaním. <span data-preview hidden>Ukážka s <a href="#idsk-3-06">možnosťou úprav</a>.</span></p>
                </div>
                <section>
                    <div class="pattern-heading"><h2>Údaje o návšteve</h2><a href="#idsk-3-06" aria-label="Upraviť návštevu">Upraviť</a></div>
                    <dl class="pattern-summary">
                        <dt>Oddelenie</dt><dd data-value="desk"></dd>
                        <dt>Termín</dt><dd data-value="time"></dd>
                        <dt>Meno a priezvisko</dt><dd data-value="person"></dd>
                        <dt>Bezbariérový vstup</dt><dd data-value="access"></dd>
                        <dt>Poznámka</dt><dd data-value="note"></dd>
                    </dl>
                </section>
                <section>
                    <div class="pattern-heading"><h2>Sprievod</h2><a href="#idsk-3-07" aria-label="Upraviť sprievod">Upraviť</a></div>
                    <dl class="pattern-summary"><dt>Sprevádzajúca osoba</dt><dd data-value="guest"></dd></dl>
                </section>
                <section>
                    <div class="pattern-heading"><h2>Prílohy</h2><a href="#idsk-3-06" aria-label="Upraviť prílohy">Upraviť</a></div>
                    <dl class="pattern-summary"><dt>Fotografia</dt><dd data-photo>Bez prílohy</dd></dl>
                </section>
                <p class="errors" role="alert" hidden tabindex="-1"></p>
                <div class="demo-row visit-actions">
                    <div class="pattern-navigation">
                        <wje-button color="primary" fill="outline" href="#idsk-3-07"><wje-icon name="arrow-left" slot="start"></wje-icon>Späť</wje-button>
                        <wje-button color="primary" type="submit">Odoslať<wje-icon name="send" slot="end"></wje-icon></wje-button>
                    </div>
                    <div class="demo-row visit-secondary">
                        <wje-button color="primary" type="button" fill="outline" data-save><wje-icon name="device-floppy" slot="start"></wje-icon>Uložiť rozpracované</wje-button>
                        <wje-button color="danger" type="button" fill="outline" data-cancel><wje-icon slot="start" name="trash"></wje-icon>Zahodiť</wje-button>
                    </div>
                </div>
                <p role="status" hidden></p>
            </form>`,
            setup(root) {
                const preview = !visit.person;
                root.querySelector('[data-preview]').hidden = !preview;
                const details = {
                    desk: desks[visit.desk] || desks.registry,
                    time: timeSlots[visit.time] || timeSlots.morning,
                    person: visit.person || 'Jana Lipová',
                    note: visit.note || 'Bez poznámky',
                    access: visit.access ? 'Áno' : 'Nie',
                    guest: visit.companion ? visit.guest || 'Chýba meno sprievodu' : 'Bez sprievodu'
                };
                for (const row of root.querySelectorAll('[data-value]')) row.textContent = details[row.dataset.value];
                if (visit.file || preview) {
                    const download = document.createElement('a');
                    download.download = visit.file?.name || 'lipovy-brod.webp';
                    const icon = document.createElement('wje-icon');
                    icon.setAttribute('name', 'download');
                    download.append(icon, download.download);
                    download.href = './assets/lipovy-brod.webp';
                    if (visit.file) {
                        download.onclick = () => {
                            const url = URL.createObjectURL(visit.file);
                            download.href = url;
                            setTimeout(() => URL.revokeObjectURL(url), 30000);
                        };
                    }
                    root.querySelector('[data-photo]').replaceChildren(download);
                }
                root.querySelector('[data-save]').onclick = () => {
                    if (preview) Object.assign(visit, { desk: 'registry', time: 'morning', person: details.person });
                    const status = root.querySelector('[role="status"]');
                    status.hidden = false;
                    status.textContent = 'Rezerváciu máte uloženú v karte až do obnovenia stránky.';
                };
                root.querySelector('[data-cancel]').onclick = startAgain;
                root.querySelector('form').onsubmit = event => {
                    event.preventDefault();
                    const error = root.querySelector('.errors');
                    if (visit.companion && !visit.guest) {
                        error.hidden = false;
                        error.textContent = 'Vráťte sa na krok Sprievod a doplňte meno.';
                        error.focus();
                        return;
                    }
                    location.hash = 'idsk-3-05';
                };
            }
        },
        '3.09': {
            full: true,
            title: 'Mestský portál Lipový Brod',
            uses: 'wje-img, wje-button, wje-card, wje-badge, wje-icon',
            html: `<section class="wrap pattern-section pattern-media pattern-hero">
                    <div>
                        <h1 tabindex="-1">Lipový Brod</h1>
                        <p class="lead">Služby, oznamy a kontakty pre obyvateľov mesta na oboch brehoch rieky.</p>
                        <p>Vybavte si návštevu úradu alebo zistite, ako mestu oznámiť poruchu vo vašej ulici.</p>
                        <div class="demo-row">
                            <wje-button color="primary" href="#sluzby">Služby</wje-button>
                            <wje-button color="primary" fill="link" href="#hodiny">Úradné hodiny</wje-button>
                        </div>
                    </div>
                    <wje-img src="./assets/lipovy-brod.webp" no-lazy alt="Radnica v Lipovom Brode za kamenným mostom"></wje-img>
                </section>
                <section class="wrap pattern-section">
                    <div class="pattern-intro">
                        <h2>Čo potrebujete vybaviť?</h2>
                        <p class="lead">Vyberte si službu a zistite, čo si priniesť a kde vybavíte žiadosť. V detaile nájdete aj kontakt na príslušné oddelenie. Ak potrebujete vybaviť viac vecí naraz, naplánujte si návštevu jednotlivých pracovísk vopred.</p>
                    </div>
                    <div class="services compact" id="portal-services"></div>
                    <div>
                        <wje-button color="primary" fill="link" aria-controls="portal-services" aria-expanded="false" data-more>Zobraziť viac služieb</wje-button>
                    </div>
                </section>
                <section class="wrap pattern-section pattern-media">
                    <div>
                        <h2>Dohodnite si návštevu</h2>
                        <p class="lead">Na matrike, oddelení daní aj parkovania si môžete vyskúšať rezerváciu na konkrétny čas. V stredu sa dá prísť aj po práci.</p>
                        <div class="demo-row"><a href="#idsk-3-06">Rezervovať termín</a></div>
                    </div>
                    <wje-img no-lazy src="./assets/radnica.svg" alt="Mestská radnica s hodinami"></wje-img>
                </section>
                <section class="wrap pattern-section pattern-media">
                    <wje-img no-lazy src="./assets/park.svg" alt="Lavička pod lipami pri rieke"></wje-img>
                    <div>
                        <h2>Pomôžte nám starať sa o mesto</h2>
                        <p class="lead">Našli ste poškodenú lavičku alebo nefunkčné osvetlenie? V zozname si overte, či už niekto problém nahlásil.</p>
                        <div class="demo-row"><a href="#podnet">Pridať podnet</a></div>
                    </div>
                </section>
                <section class="wrap pattern-section pattern-links">
                    <div>
                        <h2>Pred návštevou úradu</h2>
                        <p class="lead">Naplánujte si cestu na Lipové námestie a overte si, kedy je otvorené vaše oddelenie.</p>
                        <a href="#kontakt">Adresa a bezbariérový vstup</a>
                    </div>
                    <ul>
                        <li><a href="#hodiny">Kedy je úrad otvorený</a></li>
                        <li><a href="#parkovanie">Parkovanie pri úrade</a></li>
                        <li><a href="#otazky">Časté otázky</a></li>
                        <li><a href="#pomoc">Pomoc pre seniorov</a></li>
                        <li><a href="#idsk-3-10">Prístupnosť portálu</a></li>
                    </ul>
                </section>
                <section class="wrap pattern-section">
                    <div class="pattern-intro">
                        <h2>Aktuality z mesta</h2>
                        <p class="lead">Čo sa mení vo vašej štvrti? Prečítajte si, ktoré opravy už mesto dokončilo, kedy sa začína zápis do škôlky a ako požiadať o pomoc s dovozom obedov.</p>
                    </div>
                    <div class="demo-stack news-cards featured-news" id="portal-news">
                        ${idskCards.newsCard('podnety', 'Čo sa podarilo opraviť v uliciach', 'Obyvatelia môžu sledovať priebeh opráv od prvého nahlásenia až po dokončenie prác. V zozname podnetov vyberte stav „Vyriešený“ a pozrite si, ktoré miesta už pracovníci mesta opravili.', 'park.svg', 'Mestský park', '2026-12-18', 'Opravy')}
                        <div class="demo-grid">
                            ${idskCards.newsCard('odpad', 'Ako vymeniť nádobu na odpad', 'Poškodené veko alebo prasknutú nádobu nahláste technickým službám. Pripravte si adresu, objem nádoby a krátky popis poškodenia.', 'radnica.svg', 'Radnica', '2026-12-16', 'Odpad')}
                            ${idskCards.newsCard('skolky', 'Zápis do materskej školy', 'Hľadáte škôlku v blízkosti bydliska? Na oddelení školstva sa dozviete termíny zápisov aj to, ako si overíte dostupnosť miest.', 'lipovy-brod.webp', 'Centrum mesta', '2026-12-12', 'Rodina')}
                            ${idskCards.newsCard('pomoc', 'Obedy aj v zimných mesiacoch', 'Mestská kuchyňa rozváža teplé obedy aj obyvateľom na druhom brehu. Na sociálnom oddelení vám poradia, ako si dohodnúť dovoz.', 'park.svg', 'Lavička pri rieke', '2026-12-09', 'Pomoc')}
                        </div>
                    </div>
                    <div class="demo-row">
                        <a href="#idsk-2-13">Zobraziť viac aktualít</a>
                        <wje-button color="primary" fill="link" aria-controls="portal-news" aria-pressed="false" data-simple>Zjednodušené karty</wje-button>
                    </div>
                </section>
                <section class="wrap pattern-section">
                    <h2>Ďalšie možnosti</h2>
                    <div class="services signposts portal-shortcuts">
                        ${idskCards.signpost('#podnety', 'Sledovať podnet', 'Pozrite si, ktoré podnety obyvatelia nahlásili a čo sa už podarilo opraviť. Zoznam môžete filtrovať podľa stavu riešenia.', '')}
                        ${idskCards.signpost('#kontakt', 'Kontakt', '', '')}
                        ${idskCards.signpost('#hodiny', 'Úradné hodiny', '', '')}
                        ${idskCards.signpost('#otazky', 'Časté otázky', '', '')}
                    </div>
                    <a href="#sluzby">Všetky služby</a>
                </section>`,
            setup(root) {
                const services = root.querySelector('#portal-services');
                for (const card of cards) {
                    const copy = card.cloneNode(true);
                    const description = document.querySelector('#detail ' + card.hash + ' .lead');
                    if (description) copy.querySelector('p').textContent = description.textContent;
                    copy.hidden = false;
                    services.append(copy);
                }
                for (const [hash, name, icon, text] of [
                    ['idsk-3-06', 'Rezervácie', 'calendar', 'Vyberte si oddelenie a termín návštevy.'],
                    ['podnet', 'Nový podnet', 'pencil', 'Upozornite nás na poruchu v meste.'],
                    ['podnety', 'Stav opráv', 'list', 'Pozrite si, ktoré podnety sa už riešia.'],
                    ['hodiny', 'Klientske centrum', 'clock', 'Úradné hodiny a kontakty.']
                ]) {
                    services.insertAdjacentHTML('beforeend', `<a href="#${hash}"><wje-card><wje-card-content>
                        <div aria-hidden="true"><wje-icon name="${icon}"></wje-icon><wje-icon name="arrow-right"></wje-icon></div>
                        <h3>${name}</h3><p>${text}</p>
                    </wje-card-content></wje-card></a>`);
                }
                const more = root.querySelector('[data-more]');
                more.onclick = () => {
                    const expanded = !services.classList.toggle('compact');
                    more.setAttribute('aria-expanded', expanded);
                    more.textContent = expanded ? 'Zobraziť menej služieb' : 'Zobraziť viac služieb';
                };
                const toggle = root.querySelector('[data-simple]');
                toggle.onclick = () => {
                    const on = root.querySelector('#portal-news').classList.toggle('simple-cards');
                    toggle.setAttribute('aria-pressed', on);
                    toggle.textContent = on ? 'Plné karty' : 'Zjednodušené karty';
                };
            }
        },
        '3.10': {
            uses: 'wje-breadcrumbs',
            html: `<div class="demo-stack statement">
                <p class="lead">Mesto Lipový Brod chce svoje služby sprístupniť aj ľuďom, ktorí web používajú pomocou klávesnice, čítačky obrazovky alebo zväčšeného textu. Na tejto stránke nájdete ukážku vyhlásenia o prístupnosti a postup, ako upozorniť mesto na prekážku pri používaní portálu.</p>
                <p>Tento vzor sa vzťahuje na <a href="#idsk-3-09">mestský portál Lipového Brodu</a>.</p>
                <h2>Stav súladu</h2>
                <p>Úroveň súladu nebola posúdená. Lipový Brod je fiktívne mesto a tento príklad nepredstavuje výsledok auditu prístupnosti.</p>
                <h2>Vypracovanie tohto vyhlásenia o prístupnosti</h2>
                <p>Vzor sme pripravili 20. decembra 2026 pre ukážku WJ Elements.</p>
                <p>Pri hodnotení by sa overilo napríklad to, či sa dá rezervácia termínu dokončiť iba klávesnicou a či čítačka obrazovky oznámi, ktoré polia treba opraviť.</p>
                <p>Prevádzkovateľ tu uvedie dátum hodnotenia, použitú metódu a dátum poslednej aktualizácie.</p>
                <h2>Spätná väzba a kontaktné informácie</h2>
                <p>Ak vám niečo bráni v používaní portálu, vyberte pod stránkou možnosť „Oznámte chybu“. Uveďte adresu stránky, použitý prehliadač a krok, ktorý sa vám nepodarilo dokončiť. Ak je pre vás napríklad neprístupný dokument, uveďte jeho názov a formát, v ktorom ho potrebujete.</p>
                <p>Formulár slúži na vyskúšanie postupu. Správa sa nikam neodošle. Ďalšie možnosti kontaktu nájdete na stránke <a href="#kontakt">Mestský úrad</a>.</p>
                <h2>Vynucovacie konanie</h2>
                <p>Ak odpoveď mesta problém nevyrieši, na tomto mieste by ste našli postup, ako sa obrátiť na príslušný orgán. Prevádzkovateľ by uviedol jeho názov, poštovú adresu a e-mail pre podnety týkajúce sa prístupnosti.</p>
                <p>V ukážke si môžete vyskúšať tiež <a href="#idsk-1-31">preskočenie na hlavný obsah</a> alebo <a href="#idsk-1-10">prechod z chybového hlásenia priamo na príslušné pole</a>.</p>
            </div>`
        }
    });
})();
