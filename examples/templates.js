(() => {
    const visit = {};
    const timeSlots = { morning: 'Pondelok o 9.00', afternoon: 'Streda o 16.30' };
    const desks = { registry: 'Matrika', taxes: 'Miestne dane', parking: 'Parkovanie' };

    function steps(number) {
        return window.idskSteps(number, [
            ['#idsk-3-06', 'Údaje o návšteve'],
            ['#idsk-3-07', 'Sprievod na úrade'],
            ['#idsk-3-08', 'Zhrnutie']
        ]);
    }

    function notice(title, message, icon = 'info-circle') {
        return `<wje-card class="city-notice" data-kind="${icon === 'info-circle' ? 'info' : 'warning'}"><wje-card-content>
            <div class="city-message">
                <wje-icon name="${icon}" aria-hidden="true"></wje-icon>
                <div><h2>${title}</h2>${message}</div>
            </div>
        </wje-card-content></wje-card>`;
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
                <idsk-title-fields class="demo-stack" position="pred"></idsk-title-fields>
                <wje-input variant="standard" label="Meno" name="first" value="Jana"></wje-input>
                <wje-input variant="standard" label="Priezvisko" name="last" value="Lipová"></wje-input>
                <idsk-title-fields class="demo-stack" position="za"></idsk-title-fields>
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
                for (const event of ['change', 'wje-select:change', 'wje-input:input']) {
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
                <p class="lead">V tejto ukážke sa voľba uchová iba do obnovenia stránky. Nevytvárame súbory cookies ani nespúšťame meranie návštevnosti.</p>
                ${mandatory}
                <h2>Nevyhnutné cookies <span class="required-mark">*</span></h2>
                <p>Na skutočnom portáli umožňujú napríklad zachovať prihlásenie počas vypĺňania žiadosti.</p>
                <wje-checkbox checked disabled>Vždy aktívne</wje-checkbox>
                <h2>Analytické cookies <small>(nepovinné)</small></h2>
                <p>Pomáhajú zistiť, ktoré služby návštevníci hľadajú najčastejšie.</p>
                <wje-checkbox name="analytics">Povoliť meranie návštevnosti</wje-checkbox>
                <h2>Preferenčné cookies <small>(nepovinné)</small></h2>
                <p>Umožňujú zapamätať si jazyk a ďalšie voľby návštevníka.</p>
                <wje-checkbox name="preferences">Zapamätať si moje voľby</wje-checkbox>
                <div class="demo-row">
                    <wje-button type="submit" color="primary"><wje-icon name="device-floppy" slot="start"></wje-icon>Uložiť nastavenia</wje-button>
                    <a href="#idsk-1-04">Otvoriť lištu cookies</a>
                </div>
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
            uses: 'wje-icon, wje-card, wje-button',
            html: `<section class="wrap visit-result">
                <wje-icon class="result-icon" name="x" aria-hidden="true"></wje-icon>
                <h1 tabindex="-1">Stránka sa nenašla (Chyba 404)</h1>
                <p class="lead">Stránka, ktorú hľadáte, neexistuje, bola presunutá alebo ste zadali nesprávnu adresu.</p>
                ${notice('Odporúčané akcie', `<ul>
                    <li>Skontrolujte, či ste správne zadali adresu stránky.</li>
                    <li>Vráťte sa na predošlú stránku alebo prejdite na domovskú stránku.</li>
                    <li>Vyhľadajte službu podľa názvu.</li>
                    <li>Ak ste sa sem dostali cez nefunkčný odkaz, nahláste nám ho.</li>
                </ul>`)}
                <div class="demo-row result-actions">
                    <wje-button color="primary" data-back><wje-icon name="arrow-left" slot="start"></wje-icon>Späť na predošlú stránku</wje-button>
                    <wje-button color="primary" fill="outline" href="#idsk-3-09"><wje-icon name="home" slot="start"></wje-icon>Domovská stránka</wje-button>
                    <wje-button color="primary" fill="outline" href="#hladat"><wje-icon name="search" slot="start"></wje-icon>Vyhľadať službu</wje-button>
                </div>
                <div class="demo-row result-actions" hidden>
                    <wje-button color="primary" href="#idsk-3-07"><wje-icon name="arrow-left" slot="start"></wje-icon>Späť na predošlý krok</wje-button>
                    <wje-button color="primary" fill="outline" data-restart><wje-icon name="refresh" slot="start"></wje-icon>Začať odznova</wje-button>
                </div>
                <wje-button color="danger" fill="link" href="#podnet"><wje-icon slot="start" name="bug"></wje-icon>Nahlásiť problém</wje-button>
                <wje-button color="primary" fill="link" data-switch>Ukázať chybu v službe</wje-button>
            </section>`,
            setup(root) {
                const [portal, reservation] = root.querySelectorAll('.result-actions');
                reservation.querySelector('[data-restart]').onclick = startAgain;
                const list = root.querySelector('ul');
                const tips = list.innerHTML;
                const change = root.querySelector('[data-switch]');
                let service = false;
                portal.querySelector('[data-back]').onclick = () => {
                    location.hash = previousRoute || 'idsk-3-09';
                };
                change.onclick = () => {
                    service = !service;
                    list.innerHTML = service ? '<li>Vráťte sa na predošlý krok alebo začnite rezerváciu odznova.</li><li>Ak sa chyba zopakuje, nahláste nám ju.</li>' : tips;
                    portal.hidden = service;
                    reservation.hidden = !service;
                    change.textContent = service ? 'Ukázať chybu v portáli' : 'Ukázať chybu v službe';
                };
            }
        },
        '3.05': {
            full: true,
            uses: 'wje-img, wje-icon, wje-card, wje-button',
            html: `<section class="wrap visit-result">
                <wje-icon class="result-icon" name="check" aria-hidden="true"></wje-icon>
                <h1 tabindex="-1">Rezerváciu ste úspešne odoslali</h1>
                <p>Číslo ukážkovej rezervácie je <strong>LB-2026-042</strong>.<br>Skutočný termín sa nevytvoril.</p>
                ${notice('Čo bude nasledovať?', '<p>Na úrade príďte k informačnému pultu päť minút pred termínom a uveďte číslo rezervácie.</p><a href="#hodiny">Úradné hodiny</a>')}
                <section class="demo-stack">
                    <h2>Nadväzujúce služby</h2>
                    <div class="demo-grid catalog-start">
                        ${[
                            ['parkovanie', 'Parkovanie', 'Kde zaparkovať v blízkosti úradu a ako zaplatiť za státie.', 'radnica.svg'],
                            ['matrika', 'Matrika', 'Ktoré doklady si priniesť na vybavenie rodného listu.', 'lipovy-brod.webp'],
                            ['podnet', 'Podnet pre mesto', 'Dajte nám vedieť o prekážke na chodníku pred úradom.', 'park.svg']
                        ].map(([id, title, text, image]) => `<a href="#${id}"><wje-card>
                            <wje-img no-lazy src="./assets/${image}" alt=""></wje-img>
                            <wje-card-content><h3>${title}</h3><p>${text}</p></wje-card-content>
                        </wje-card></a>`).join('')}
                    </div>
                </section>
                <section class="demo-stack">
                    <h2>V prípade otázok kontaktujte</h2>
                    <wje-card><wje-card-content><div class="demo-row visit-contact">
                        <wje-img no-lazy src="./assets/radnica.svg" alt=""></wje-img>
                        <div><h3>Mestský úrad Lipový Brod</h3><a href="#kontakt">Adresa a kontaktné údaje</a></div>
                        <wje-button color="primary" fill="outline" data-restart>Nová rezervácia</wje-button>
                    </div></wje-card-content></wje-card>
                </section>
            </section>`,
            setup(root) {
                root.querySelector('[data-restart]').onclick = startAgain;
            }
        },
        '3.06': {
            full: true,
            title: 'Rezervácia návštevy',
            uses: 'idsk-error-summary, wje-accordion, wje-progress-bar, wje-radio-group, wje-divider, wje-input, wje-checkbox, wje-select, wje-textarea, wje-file-upload',
            html: `<form class="wrap demo-stack visit-form" autocomplete="off" novalidate>
                ${steps(1)}
                <h1 tabindex="-1">Rezervácia návštevy</h1>
                <p class="lead">Vyberte si oddelenie a termín. Ak potrebujete sprievod, v ďalšom kroku doplníte jeho meno.</p>
                ${mandatory}
                ${notice('Skúšobná rezervácia', '<p>Použite vymyslené údaje. Zostanú v tejto karte do obnovenia stránky.</p>')}
                <idsk-error-summary class="errors" role="alert" hidden tabindex="-1"></idsk-error-summary>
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
                    const errors = form.querySelector('.errors');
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
            uses: 'wje-progress-bar, wje-accordion, wje-input, wje-card, wje-button',
            html: () => `<form class="wrap demo-stack visit-form" autocomplete="off" novalidate>
                ${steps(2)}
                <h1 tabindex="-1">Sprievod na úrade</h1>
                <p class="lead">Ak prídete s ďalšou osobou, rezervujeme miesto aj pre ňu.</p>
                ${mandatory}
                ${visit.companion ? `<wje-input name="guest" label="Meno sprevádzajúcej osoby" variant="standard" maxlength="80" required message-valuemissing="Zadajte meno sprevádzajúcej osoby."></wje-input>` :
                    notice('Doplňte údaje v predchádzajúcich krokoch', '<p>Ak potrebujete sprievod, vráťte sa o krok späť a zaškrtnite pole „Prídem so sprievodom“. Inak pokračujte na zhrnutie.</p>', 'alert-triangle')}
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
            uses: 'wje-accordion, wje-progress-bar, wje-button, wje-icon',
            html: `<form class="wrap demo-stack visit-form visit-summary">
                ${steps(3)}
                <h1 tabindex="-1">Zhrnutie</h1>
                <p class="lead">Skontrolujte údaje pred odoslaním.</p>
                <p data-preview hidden>Prezeráte si vyplnený príklad. <a href="#idsk-3-06">Začať vlastnú rezerváciu</a></p>
                <section>
                    <div class="pattern-heading"><h2>Údaje o návšteve</h2><a href="#idsk-3-06">Upraviť návštevu</a></div>
                    <dl class="pattern-summary">
                        <dt>Oddelenie</dt><dd data-value="desk"></dd>
                        <dt>Termín</dt><dd data-value="time"></dd>
                        <dt>Meno a priezvisko</dt><dd data-value="person"></dd>
                        <dt>Bezbariérový vstup</dt><dd data-value="access"></dd>
                        <dt>Poznámka</dt><dd data-value="note"></dd>
                    </dl>
                </section>
                <section>
                    <div class="pattern-heading"><h2>Sprievod</h2><a href="#idsk-3-07">Upraviť sprievod</a></div>
                    <dl class="pattern-summary"><dt>Sprevádzajúca osoba</dt><dd data-value="guest"></dd></dl>
                </section>
                <section>
                    <div class="pattern-heading"><h2>Prílohy</h2><a href="#idsk-3-06">Upraviť prílohy</a></div>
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
                <p role="status"></p>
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
                    download.textContent = download.download;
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
                    root.querySelector('[role="status"]').textContent = 'Rezerváciu máte uloženú v karte až do obnovenia stránky.';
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
                        <h1 tabindex="-1">Mesto Lipový Brod</h1>
                        <p class="lead">Služby, oznamy a kontakty pre obyvateľov mesta na oboch brehoch rieky.</p>
                        <p>Vybavte si návštevu úradu alebo zistite, ako mestu oznámiť poruchu vo vašej ulici.</p>
                        <div class="demo-row">
                            <wje-button color="primary" href="#hladat">Vyhľadať službu</wje-button>
                            <wje-button color="primary" fill="link" href="#hodiny">Úradné hodiny</wje-button>
                        </div>
                    </div>
                    <wje-img src="./assets/lipovy-brod.webp" no-lazy alt="Radnica v Lipovom Brode za kamenným mostom"></wje-img>
                </section>
                <section class="wrap pattern-section">
                    <div class="pattern-intro">
                        <h2>Čo potrebujete vybaviť?</h2>
                        <p class="lead">Vyberte oblasť a zistite, aké doklady si priniesť, koľko zaplatíte a kde vybavíte žiadosť.</p>
                    </div>
                    <div class="services compact" id="portal-services"></div>
                    <div>
                        <wje-button color="primary" fill="link" aria-controls="portal-services" aria-expanded="false" data-more>Zobraziť viac služieb</wje-button>
                        <wje-button color="primary" fill="link" aria-pressed="false" data-simple>Zjednodušené karty</wje-button>
                    </div>
                </section>
                <section class="wrap pattern-section pattern-media">
                    <div>
                        <h2>Dohodnite si návštevu</h2>
                        <p class="lead">Na matrike, oddelení daní aj parkovania si môžete vyskúšať rezerváciu na konkrétny čas. V stredu sa dá prísť aj po práci.</p>
                        <p><a href="#idsk-3-06">Rezervovať termín</a></p>
                    </div>
                    <wje-img no-lazy src="./assets/radnica.svg" alt="Mestská radnica s hodinami"></wje-img>
                </section>
                <section class="wrap pattern-section pattern-media">
                    <wje-img no-lazy src="./assets/park.svg" alt="Lavička pod lipami pri rieke"></wje-img>
                    <div>
                        <h2>Pomôžte nám starať sa o mesto</h2>
                        <p class="lead">Našli ste poškodenú lavičku alebo nefunkčné osvetlenie? V zozname si overte, či už niekto problém nahlásil.</p>
                        <p><a href="#podnet">Pridať podnet</a></p>
                    </div>
                </section>
                <section class="wrap pattern-section pattern-links">
                    <div>
                        <h2>Pred návštevou úradu</h2>
                        <p class="lead">Naplánujte si cestu na Lipové námestie.</p>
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
                        <p class="lead">Čo sa mení vo vašej štvrti, kedy sa začína zápis do škôlky a ako požiadať o pomoc.</p>
                    </div>
                    <div class="demo-stack news-cards featured-news">
                        ${idskCards.newsCard('podnety', 'Čo sa podarilo opraviť v uliciach', 'Prejdite si podnety obyvateľov a pozrite si, ktoré opravy už mesto dokončilo.', 'park.svg', 'Mestský park', '2026-12-18', 'Opravy')}
                        <div class="demo-grid">
                            ${idskCards.newsCard('odpad', 'Ako vymeniť nádobu na odpad', 'Na vyzdvihnutie novej nádoby stačí číslo domu a fotografia poškodenej nádoby.', 'radnica.svg', 'Radnica', '2026-12-16', 'Odpad')}
                            ${idskCards.newsCard('skolky', 'Zápis do materskej školy', 'Pozrite si, čo budete potrebovať pri podaní žiadosti o prijatie dieťaťa.', 'lipovy-brod.webp', 'Centrum mesta', '2026-12-12', 'Rodina')}
                            ${idskCards.newsCard('pomoc', 'Obedy aj v zimných mesiacoch', 'Mestská kuchyňa rozváža teplé obedy aj obyvateľom na druhom brehu.', 'park.svg', 'Lavička pri rieke', '2026-12-09', 'Pomoc')}
                        </div>
                    </div>
                    <a href="#idsk-2-13">Zobraziť viac aktualít</a>
                </section>
                <section class="wrap pattern-section">
                    <h2>Ďalšie možnosti</h2>
                    <div class="services signposts portal-shortcuts">
                        ${idskCards.signpost('#podnety', 'Sledovať podnet', 'Zistite, čo sa práve opravuje.', '')}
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
                    const on = root.classList.toggle('simple-cards');
                    toggle.setAttribute('aria-pressed', on);
                    toggle.textContent = on ? 'Plné karty' : 'Zjednodušené karty';
                };
            }
        },
        '3.10': {
            uses: 'wje-breadcrumbs, wje-button, wje-card',
            html: `<div class="demo-stack statement">
                <p class="lead">Mesto Lipový Brod chce svoje služby sprístupniť aj ľuďom, ktorí web používajú pomocou klávesnice, čítačky obrazovky alebo zväčšeného textu.</p>
                <p>Ide o vzor pre fiktívny <a href="#idsk-3-09">mestský portál</a>. Text nepredstavuje oficiálne vyhlásenie mesta ani výsledok auditu.</p>
                <h2>Stav súladu</h2>
                <p>Úroveň súladu zatiaľ nebola posúdená. Stav možno uviesť po vyhodnotení konkrétneho webu vrátane formulárov, dokumentov a mobilnej verzie.</p>
                <h2>Neprístupný obsah</h2>
                <p>Osobitnú kontrolu si vyžaduje prepínač témy a ovládanie zbalenej navigácie. Vyskúšajte si <a href="#idsk-1-31">preskočenie na hlavný obsah</a>.</p>
                <h2>Vypracovanie vyhlásenia</h2>
                <p>Tento príklad bol pripravený 20. decembra 2026 pre ukážku WJ Elements. Pri nasadení sa tu uvedie dátum hodnotenia, použitá metóda a posledná aktualizácia.</p>
                <h2>Spätná väzba a kontaktné informácie</h2>
                <p>Pri opise problému uveďte adresu stránky, použitý prehliadač a krok, ktorý sa vám nepodarilo dokončiť. V ukážke sa správa nikam neodošle.</p>
                <div><wje-button color="primary" href="#podnet">Vyskúšať nahlásenie problému</wje-button></div>
                <h2>Vynucovacie konanie</h2>
                <p>Na skutočnom portáli tu prevádzkovateľ uvedie kontakty na príslušný orgán a postup pre prípad, že odpoveďou nebol problém vyriešený.</p>
            </div>`
        }
    });
})();
