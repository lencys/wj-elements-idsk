(() => {
    const visit = {};
    const timeSlots = { morning: 'Pondelok o 9.00', afternoon: 'Streda o 16.30' };
    const desks = { registry: 'Matrika', taxes: 'Miestne dane', parking: 'Parkovanie' };

    function steps(number) {
        return `<div class="visit-progress">
            <wje-accordion>
                <wje-accordion-item>
                    <strong slot="headline">Krok ${number} z 3</strong>
                    <ol slot="content">
                        <li><a href="#idsk-3-06">Údaje o návšteve</a></li>
                        <li><a href="#idsk-3-07">Doplňujúce údaje</a></li>
                        <li><a href="#idsk-3-08">Zhrnutie</a></li>
                    </ol>
                </wje-accordion-item>
            </wje-accordion>
            <wje-progress-bar color="primary" aria-label="Priebeh rezervácie" progress="${Math.round(100 * number / 3)}"></wje-progress-bar>
        </div>`;
    }

    function notice(title, message, icon = 'info-circle') {
        return `<wje-card class="visit-notice"><wje-card-content>
            <h3><wje-icon name="${icon}"></wje-icon>${title}</h3>
            ${message}
        </wje-card-content></wje-card>`;
    }

    function startAgain() {
        for (const key of Object.keys(visit)) delete visit[key];
        location.hash = 'idsk-3-06';
    }

    Object.assign(window.idskPages, {
        '3.01': {
            uses: 'wje-sliding-container, wje-menu, wje-button',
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
            uses: 'wje-input, wje-button',
            html: `<form class="demo-form" autocomplete="off">
                <p>Ak používate viac titulov, pridajte pre každý samostatné pole. Použite vymyslené meno.</p>
                <div class="demo-stack" data-position="pred"></div>
                <wje-input variant="standard" label="Meno" name="first" value="Jana"></wje-input>
                <wje-input variant="standard" label="Priezvisko" name="last" value="Lipová"></wje-input>
                <div class="demo-stack" data-position="za"></div>
                <div><wje-button color="primary" type="submit">Zobraziť celé meno</wje-button></div>
                <p role="status"></p>
            </form>`,
            setup(root) {
                for (const group of root.querySelectorAll('[data-position]')) {
                    const position = group.dataset.position;
                    group.innerHTML = `<div><wje-button type="button" fill="outline" color="primary"><wje-icon name="plus" slot="start"></wje-icon>Pridať titul ${position} menom</wje-button></div>`;
                    const add = group.querySelector('wje-button');
                    add.onclick = () => {
                        const row = document.createElement('div');
                        row.className = 'demo-row title-input';
                        row.innerHTML = `<wje-input variant="standard" label="Titul ${position} menom" placeholder="${position === 'pred' ? 'Mgr.' : 'PhD.'}"></wje-input>
                            <wje-button type="button" fill="link" color="danger">Odstrániť</wje-button>`;
                        row.querySelector('wje-button').onclick = () => {
                            row.remove();
                            root.querySelector('[role="status"]').textContent = '';
                            add.focus();
                        };
                        group.insertBefore(row, add.parentElement);
                        row.querySelector('wje-input').focus();
                    };
                }
                root.querySelector('form').onsubmit = event => {
                    event.preventDefault();
                    const words = selector => [...root.querySelectorAll(selector)].map(i => i.value.trim()).filter(Boolean);
                    const name = words('[data-position="pred"] wje-input, wje-input[name]').join(' ');
                    root.querySelector('[role="status"]').textContent = [name, ...words('[data-position="za"] wje-input')].filter(Boolean).join(', ') || 'Zadajte meno.';
                };
            }
        },
        '3.03': {
            uses: 'wje-checkbox, wje-button',
            html: `<form class="demo-form">
                <p>V tejto ukážke sa voľba uchová iba do obnovenia stránky. Nevytvárame súbory cookies ani nespúšťame meranie návštevnosti.</p>
                <h2>Nevyhnutné cookies</h2>
                <p>Na skutočnom portáli umožňujú napríklad zachovať prihlásenie počas vypĺňania žiadosti.</p>
                <wje-checkbox checked disabled>Vždy aktívne</wje-checkbox>
                <h2>Analytické cookies</h2>
                <p>Pomáhajú zistiť, ktoré služby návštevníci hľadajú najčastejšie.</p>
                <wje-checkbox name="analytics">Povoliť meranie návštevnosti</wje-checkbox>
                <h2>Preferenčné cookies</h2>
                <p>Umožňujú zapamätať si jazyk a ďalšie voľby návštevníka.</p>
                <wje-checkbox name="preferences">Zapamätať si moje voľby</wje-checkbox>
                <div class="demo-row">
                    <wje-button type="submit" color="primary">Uložiť nastavenia</wje-button>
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
                <wje-icon class="result-icon" name="circle-x" aria-hidden="true"></wje-icon>
                <h1 tabindex="-1">Stránka sa nenašla (Chyba 404)</h1>
                <p class="lead">Adresa môže byť nesprávna alebo sme stránku presunuli.</p>
                ${notice('Odporúčané akcie', `<ul>
                    <li>Skontrolujte, či ste správne zadali adresu stránky.</li>
                    <li>Vyhľadajte službu podľa názvu alebo sa vráťte na <a href="#idsk-3-09">mestský portál</a>.</li>
                </ul>`)}
                <div class="demo-row">
                    <wje-button color="primary" href="#hladat"><wje-icon name="search" slot="start"></wje-icon>Vyhľadať službu</wje-button>
                    <wje-button color="primary" fill="outline" href="#domov">Domov</wje-button>
                </div>
                <wje-button color="primary" fill="link" data-switch>Ukázať chybu v službe</wje-button>
            </section>`,
            setup(root) {
                let service = false;
                const portalActions = root.querySelector('.demo-row').innerHTML;
                const change = root.querySelector('[data-switch]');
                change.onclick = () => {
                    service = !service;
                    root.querySelector('.lead').textContent = service ? 'Tento krok rezervácie nie je dostupný. Vráťte sa na začiatok služby.' : 'Adresa môže byť nesprávna alebo sme stránku presunuli.';
                    root.querySelector('li:last-child').innerHTML = service ? 'Otvorte <a href="#idsk-3-06">rezerváciu návštevy</a> a skontrolujte zvolený krok.' : 'Vyhľadajte službu podľa názvu alebo sa vráťte na <a href="#idsk-3-09">mestský portál</a>.';
                    root.querySelector('.demo-row').innerHTML = service ? '<wje-button color="primary" href="#idsk-3-06">Späť na službu</wje-button>' : portalActions;
                    change.textContent = service ? 'Ukázať chybu v portáli' : 'Ukázať chybu v službe';
                };
            }
        },
        '3.05': {
            full: true,
            uses: 'wje-icon, wje-card, wje-button',
            html: `<section class="wrap visit-result">
                <wje-icon class="result-icon" name="circle-check" aria-hidden="true"></wje-icon>
                <h1 tabindex="-1">Rezerváciu ste úspešne odoslali</h1>
                <p class="lead">Číslo ukážkovej rezervácie je <strong>LB-2026-042</strong>. Skutočný termín sa nevytvoril.</p>
                ${notice('Čo bude nasledovať?', '<p>Na úrade by ste prišli k informačnému pultu päť minút pred termínom a uviedli číslo rezervácie.</p>')}
                <div class="demo-row"><wje-button color="primary">Nová rezervácia</wje-button><a href="#hodiny">Úradné hodiny</a></div>
                <h2>Súvisiace služby</h2>
                <div class="demo-grid catalog-start">
                    <a href="#parkovanie"><wje-card><wje-card-content><h3>Parkovanie</h3><p>Kde zaparkovať pri úrade</p></wje-card-content></wje-card></a>
                    <a href="#kontakt"><wje-card><wje-card-content><h3>Kontakt na úrad</h3><p>Ako nás nájdete</p></wje-card-content></wje-card></a>
                </div>
            </section>`,
            setup(root) {
                root.querySelector('wje-button').onclick = startAgain;
            }
        },
        '3.06': {
            title: 'Rezervácia návštevy',
            uses: 'wje-accordion, wje-progress-bar, wje-radio-group, wje-input, wje-checkbox, wje-select, wje-textarea, wje-file-upload',
            html: `<form class="demo-form" autocomplete="off" novalidate>
                ${steps(1)}
                <p>Vyberte si oddelenie a termín. Polia označené hviezdičkou sú povinné.</p>
                ${notice('Skúšobná rezervácia', '<p>Použite vymyslené údaje. Zostanú v tejto karte do obnovenia stránky.</p>')}
                <div class="errors" role="alert" hidden tabindex="-1"></div>
                <wje-select name="desk" label="Oddelenie" required variant="standard" placeholder="Vyberte oddelenie">
                    ${Object.entries(desks).map(([key,label]) => `<wje-option value="${key}">${label}</wje-option>`).join('')}
                </wje-select>
                <wje-radio-group name="time" required label="Kedy chcete prísť?" message-valuemissing="Vyberte termín návštevy.">
                    ${Object.entries(timeSlots).map(([key,label]) => `<wje-radio value="${key}">${label}</wje-radio>`).join('')}
                </wje-radio-group>
                <wje-input name="person" label="Meno a priezvisko" variant="standard" required placeholder="Jana Lipová" maxlength="80" message-valuemissing="Zadajte meno a priezvisko."></wje-input>
                <wje-textarea name="note" variant="standard" label="Poznámka (nepovinné)" rows="3" placeholder="Čo potrebujete vybaviť?"></wje-textarea>
                <div data-photo>${idskPages['1.11'].html}</div>
                <wje-checkbox name="companion">Prídem so sprievodom</wje-checkbox>
                <div class="demo-row visit-actions">
                    <wje-button color="primary" fill="outline" href="#idsk-3-09"><wje-icon name="arrow-left" slot="start"></wje-icon>Späť</wje-button>
                    <wje-button color="primary" type="submit">Pokračovať<wje-icon name="arrow-right" slot="end"></wje-icon></wje-button>
                </div>
            </form>`,
            setup(root) {
                const form = root.querySelector('form');
                root.querySelector('#photo-label').textContent = 'Fotografia k návšteve (nepovinné)';
                idskPages['1.11'].setup(root.querySelector('[data-photo]'), visit);
                const fields = Object.fromEntries([...form.querySelectorAll('[name]:not(wje-icon)')].map(field => [field.getAttribute('name'), field]));
                for (const [name, field] of Object.entries(fields)) {
                    if (visit[name] == null) continue;
                    if (name === 'companion') field.checked = visit.companion;
                    else if (name === 'desk') field.selectOption(visit.desk, true);
                    else field.value = visit[name];
                }
                form.onsubmit = event => {
                    event.preventDefault();
                    const errors = form.querySelector('.errors');
                    const problems = [];
                    if (!desks[fields.desk.value?.[0]]) problems.push('Vyberte oddelenie.');
                    if (!fields.time.checkValidity()) problems.push('Vyberte termín návštevy.');
                    if (!fields.person.checkValidity() || !fields.person.value.trim()) problems.push('Zadajte meno a priezvisko.');
                    if (problems.length) {
                        errors.hidden = false;
                        errors.textContent = problems.join(' ');
                        errors.focus();
                        return;
                    }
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
            title: 'Sprievod na úrade',
            uses: 'wje-progress-bar, wje-accordion, wje-input, wje-card, wje-button',
            html: () => `<form class="demo-form" autocomplete="off" novalidate>
                ${steps(2)}
                <p>Ak prídete s ďalšou osobou, rezervujeme miesto aj pre ňu.</p>
                ${visit.companion ? `<wje-input name="guest" label="Meno sprevádzajúcej osoby" variant="standard" maxlength="80" required message-valuemissing="Zadajte meno sprevádzajúcej osoby."></wje-input>` :
                    notice('Doplňte údaje v predchádzajúcich krokoch', '<p>Ak potrebujete sprievod, vráťte sa o krok späť a zaškrtnite pole „Prídem so sprievodom“. Inak pokračujte na zhrnutie.</p>', 'alert-triangle')}
                <div class="demo-row visit-actions">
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
            title: 'Zhrnutie',
            uses: 'wje-accordion, wje-progress-bar, wje-button, wje-checkbox',
            html: `<form class="demo-stack visit-summary">
                ${steps(3)}
                <p class="lead">Skontrolujte údaje pred odoslaním.</p>
                <p data-preview hidden>Prezeráte si vyplnený príklad. <a href="#idsk-3-06">Začať vlastnú rezerváciu</a></p>
                <section>
                    <div class="demo-row"><h2>Údaje o návšteve</h2><a href="#idsk-3-06">Upraviť návštevu</a></div>
                    <dl>
                        <dt>Oddelenie</dt><dd data-value="desk"></dd>
                        <dt>Termín</dt><dd data-value="time"></dd>
                        <dt>Meno a priezvisko</dt><dd data-value="person"></dd>
                        <dt>Poznámka</dt><dd data-value="note"></dd>
                    </dl>
                </section>
                <section>
                    <div class="demo-row"><h2>Sprievod</h2><a href="#idsk-3-07">Upraviť sprievod</a></div>
                    <dl><dt>Sprevádzajúca osoba</dt><dd data-value="guest"></dd></dl>
                </section>
                <section>
                    <div class="demo-row"><h2>Prílohy</h2><a href="#idsk-3-06">Upraviť prílohy</a></div>
                    <dl><dt>Fotografia</dt><dd data-photo>Bez prílohy</dd></dl>
                </section>
                <wje-checkbox>Potvrdzujem správnosť údajov v ukážke.</wje-checkbox>
                <p class="errors" role="alert" hidden tabindex="-1"></p>
                <div class="demo-row visit-actions">
                    <wje-button color="primary" fill="outline" href="#idsk-3-07"><wje-icon name="arrow-left" slot="start"></wje-icon>Späť</wje-button>
                    <wje-button color="primary" type="submit">Odoslať<wje-icon name="send" slot="end"></wje-icon></wje-button>
                    <wje-button color="primary" type="button" fill="outline" data-save><wje-icon name="device-floppy" slot="start"></wje-icon>Uložiť rozpracované</wje-button>
                    <wje-button color="danger" type="button" fill="outline" data-cancel>Zahodiť</wje-button>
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
                    if ((visit.companion && !visit.guest) || !root.querySelector('wje-checkbox').checked) {
                        error.hidden = false;
                        error.textContent = visit.companion && !visit.guest ? 'Vráťte sa na krok Sprievod a doplňte meno.' : 'Potvrďte správnosť údajov v ukážke.';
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
            uses: 'wje-img, wje-button, wje-card, wje-accordion, wje-icon',
            html: `<section class="wrap hero">
                    <div>
                        <h1 tabindex="-1">Mesto Lipový Brod</h1>
                        <p class="lead">Služby, oznamy a kontakty pre obyvateľov mesta na oboch brehoch rieky.</p>
                        <div class="demo-row">
                            <wje-button color="primary" href="#hladat">Vyhľadať službu<wje-icon slot="end" name="arrow-right"></wje-icon></wje-button>
                            <a href="#hodiny">Úradné hodiny</a>
                        </div>
                    </div>
                    <wje-img src="./assets/lipovy-brod.webp" no-lazy alt="Radnica v Lipovom Brode za kamenným mostom"></wje-img>
                </section>
                <section class="wrap demo-stack">
                    <h2>Čo potrebujete vybaviť?</h2>
                    <p>Vyberte oblasť a zistite, čo si priniesť na úrad.</p>
                    <div class="services"></div>
                    <div><wje-button color="primary" fill="outline" aria-expanded="false" data-more>Zobraziť viac služieb</wje-button></div>
                </section>
                <section class="wrap portal-row">
                    <wje-img no-lazy src="./assets/radnica.svg" alt="Mestská radnica s hodinami"></wje-img>
                    <div class="demo-stack">
                        <h2>Dohodnite si návštevu</h2>
                        <p>Na matrike, oddelení daní aj parkovania si môžete vyskúšať rezerváciu na konkrétny čas. V stredu sa dá prísť aj po práci.</p>
                        <div><wje-button color="primary" href="#idsk-3-06">Rezervovať termín</wje-button></div>
                    </div>
                </section>
                <section class="wrap portal-row">
                    <div class="demo-stack">
                        <h2>Pomôžte nám starať sa o mesto</h2>
                        <p>Našli ste poškodenú lavičku alebo nefunkčné osvetlenie? V zozname si overte, či už niekto problém nahlásil.</p>
                        <div class="demo-row"><wje-button color="primary" href="#podnet">Pridať podnet</wje-button><a href="#podnety">Zoznam podnetov</a></div>
                    </div>
                    <wje-img no-lazy src="./assets/park.svg" alt="Lavička pod lipami pri rieke"></wje-img>
                </section>
                <div class="portal-links">
                    <section class="wrap portal-row">
                        <div><h2>Pred návštevou úradu</h2><p>Naplánujte si cestu na Lipové námestie.</p></div>
                        <ul>
                            <li><a href="#kontakt">Adresa a bezbariérový vstup</a></li>
                            <li><a href="#hodiny">Kedy je úrad otvorený</a></li>
                            <li><a href="#parkovanie">Parkovanie pri úrade</a></li>
                        </ul>
                    </section>
                </div>
                <section class="wrap demo-stack">
                    <h2>Aktuality z mesta</h2>
                    <wje-card class="featured-news"><wje-card-content>
                        <div class="portal-row">
                            <wje-img no-lazy src="./assets/park.svg" alt=""></wje-img>
                            <div class="demo-stack">
                                <p>18. decembra 2026</p>
                                <h3><a href="#podnety">Čo sa podarilo opraviť v uliciach</a></h3>
                                <p>Prejdite si podnety obyvateľov a pozrite si, ktoré opravy už mesto dokončilo.</p>
                            </div>
                        </div>
                    </wje-card-content></wje-card>
                    <div class="demo-grid">
                        ${[
                            ['odpad','16. decembra 2026','Ako vymeniť poškodenú nádobu na odpad'],
                            ['skolky','12. decembra 2026','Pripravte sa na zápis do materskej školy'],
                            ['pomoc','9. decembra 2026','Donáška obedov aj v zimných mesiacoch']
                        ].map(([id,date,caption]) => `<wje-card><wje-card-content><p>${date}</p><h3><a href="#${id}">${caption}</a></h3></wje-card-content></wje-card>`).join('')}
                    </div>
                </section>
                <section class="wrap demo-stack" data-faq></section>`,
            setup(root) {
                const services = root.querySelector('.services');
                for (const card of cards) {
                    const copy = card.cloneNode(true);
                    copy.hidden = false;
                    services.append(copy);
                }
                root.querySelector('[data-faq]').innerHTML = document.querySelector('#otazky').innerHTML;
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
                services.classList.add('compact');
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
                <h2>Postup pri riešení podnetu</h2>
                <p>Na skutočnom portáli tu prevádzkovateľ uvedie kontakty na príslušný orgán a postup pre prípad, že odpoveďou nebol problém vyriešený.</p>
            </div>`
        }
    });
})();
