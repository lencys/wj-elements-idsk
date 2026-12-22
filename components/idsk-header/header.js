customElements.define(
    'idsk-header',
    class extends HTMLElement {
        connectedCallback() {
            if (this.shadowRoot) return;
            const site = new URL('../', idskBase).href;
            const root = attachIdskShadow(
                this,
                `
                <header>
                    <idsk-header-bar></idsk-header-bar>
                    <div class="wrap city-head">
                        <a class="city-logo" href="${site}index.html">
                            <img src="${site}assets/state-sign.svg" width="33" height="41" alt="" />
                            <span>
                                Lipový Brod
                                <small>Mestský úrad</small>
                            </span>
                            <span>
                                Rezervácia
                                <small>Lipový Brod</small>
                            </span>
                        </a>
                        <div class="city-tools">
                            <form role="search" aria-label="Vyhľadávanie v hlavičke">
                                <wje-input
                                    variant="standard"
                                    aria-label="Názov služby"
                                    placeholder="Napr. parkovanie"
                                    hidden
                                ></wje-input>
                                <wje-button
                                    type="submit"
                                    fill="link"
                                    color="primary"
                                    label="Vyhľadať službu"
                                    aria-expanded="false"
                                    aria-controls="suggestions"
                                >
                                    <wje-icon name="search"></wje-icon>
                                </wje-button>
                                <wje-menu id="suggestions" aria-label="Návrhy služieb">
                                    <wje-menu-item
                                        href="${site}pages/pobyt.html"
                                        data-keywords="byvanie bydlisko zmena adresy stahovanie trvaleho pobytu Prihlásenie na novú adresu a potvrdenie o pobyte."
                                    >
                                        Trvalý pobyt
                                    </wje-menu-item>
                                    <wje-menu-item
                                        href="${site}pages/parkovanie.html"
                                        data-keywords="auto vozidlo rezidentska parkovacia karta doprava Rezidentská karta a parkovanie pre návštevy."
                                    >
                                        Parkovanie
                                    </wje-menu-item>
                                    <wje-menu-item
                                        href="${site}pages/odpad.html"
                                        data-keywords="smeti kontajner smetne nadoby odvoz odpady recyklacia Termíny zberu, výmena nádoby a triedenie odpadu."
                                    >
                                        Odvoz odpadu
                                    </wje-menu-item>
                                    <wje-menu-item
                                        href="${site}pages/matrika.html"
                                        data-keywords="svadba narodenie umrtie rodny list sobasny list sobas Rodné a sobášne listy aj termíny sobášov."
                                    >
                                        Matrika
                                    </wje-menu-item>
                                    <wje-menu-item
                                        href="${site}pages/dane.html"
                                        data-keywords="dan domu bytu pozemok pes poplatok Daň z nehnuteľnosti, daň za psa a miestne poplatky."
                                    >
                                        Miestne dane
                                    </wje-menu-item>
                                    <wje-menu-item
                                        href="${site}pages/stavby.html"
                                        data-keywords="stavebny urad stavebne povolenie ohlasenie rekonstrukcia Konzultácia k drobnej stavbe či úprave domu."
                                    >
                                        Stavby a úpravy
                                    </wje-menu-item>
                                    <wje-menu-item
                                        href="${site}pages/skolky.html"
                                        data-keywords="skolka skoly vzdelavanie deti dieta skolstvo Zápis detí do škôlky a prehľad voľných miest."
                                    >
                                        Materské školy
                                    </wje-menu-item>
                                    <wje-menu-item
                                        href="${site}pages/pomoc.html"
                                        data-keywords="socialne sluzby opatrovanie dochodcovia seniori obedy Donáška obedov a domáca opatera."
                                    >
                                        Pomoc seniorom
                                    </wje-menu-item>
                                </wje-menu>
                            </form>
                            <wje-button
                                data-member
                                fill="link"
                                color="primary"
                                label="Moje podnety"
                                href="${site}pages/podnety.html"
                            >
                                <wje-icon name="mail" filled></wje-icon>
                            </wje-button>
                            <wje-button
                                data-member
                                fill="link"
                                color="primary"
                                label="Oznamy"
                                href="${site}pages/oznamy.html"
                            >
                                <wje-icon name="bell" filled></wje-icon>
                            </wje-button>
                            <wje-button fill="link" color="primary" label="Časté otázky" href="${site}index.html#otazky">
                                <wje-icon name="help-circle"></wje-icon>
                            </wje-button>
                            <wje-dropdown placement="bottom-start" offset="5">
                                <wje-button slot="trigger" color="primary" fill="link">
                                    Navigácia
                                    <wje-icon slot="end" name="chevron-down"></wje-icon>
                                </wje-button>
                                <wje-menu active aria-label="Navigácia služby">
                                    <wje-menu-item href="${site}index.html">Domov</wje-menu-item>
                                    <wje-menu-item href="${site}index.html#sluzby">Služby</wje-menu-item>
                                    <wje-menu-item href="${site}pages/podnety.html">Podnety</wje-menu-item>
                                    <wje-menu-item href="${site}index.html#hodiny">Úradné hodiny</wje-menu-item>
                                    <wje-menu-item href="${site}pages/katalog.html">Ukážky IDSK</wje-menu-item>
                                </wje-menu>
                            </wje-dropdown>
                            <wje-button fill="link" color="primary" href="${site}index.html#kontakt">Kontakt</wje-button>
                            <wje-button data-login color="primary" fill="outline" aria-controls="mobile">
                                <wje-icon name="user" filled slot="start"></wje-icon>
                                Prihlásiť sa
                            </wje-button>
                            <wje-button data-member data-profile color="primary" fill="link" aria-controls="mobile">
                                <wje-avatar slot="start" label="Jana Lipová">
                                    <wje-icon slot="icon" name="user" filled></wje-icon>
                                </wje-avatar>
                                <span>
                                    Jana
                                    <small>Profil mesta</small>
                                </span>
                            </wje-button>
                        </div>
                        <wje-button
                            id="menu"
                            fill="outline"
                            color="primary"
                            aria-expanded="false"
                            aria-controls="mobile"
                        >
                            <wje-icon name="menu-2" slot="start"></wje-icon>
                            Menu
                        </wje-button>
                    </div>
                    <nav id="nav" aria-label="Hlavná navigácia">
                        <wje-menu
                            class="wrap"
                            variant="megamenu"
                            active
                            aria-label="Hlavná navigácia"
                            aria-orientation="horizontal"
                        >
                            <wje-menu-item href="${site}index.html">Domov</wje-menu-item>
                            <wje-menu-item href="${site}index.html#sluzby">Služby</wje-menu-item>
                            <wje-menu-item manual aria-label="Podnety">
                                Podnety
                                <wje-menu slot="submenu" placement="bottom-start" aria-label="Podnety">
                                    <wje-menu-item href="${site}pages/podnety.html">Zoznam podnetov</wje-menu-item>
                                    <wje-menu-item href="${site}pages/podnet.html">Pridať podnet</wje-menu-item>
                                </wje-menu>
                            </wje-menu-item>
                            <wje-menu-item manual aria-label="Mestský úrad">
                                Mestský úrad
                                <wje-menu slot="submenu" placement="bottom-start" aria-label="Mestský úrad">
                                    <wje-menu-item href="${site}pages/portal.html">Mestský portál</wje-menu-item>
                                    <wje-menu-item href="${site}pages/rezervacia.html">
                                        Rezervácia návštevy
                                    </wje-menu-item>
                                    <wje-menu-item href="${site}index.html#hodiny">Úradné hodiny</wje-menu-item>
                                    <wje-menu-item href="${site}index.html#otazky">Časté otázky</wje-menu-item>
                                    <wje-menu-item href="${site}index.html#kontakt">Kontakt</wje-menu-item>
                                </wje-menu>
                            </wje-menu-item>
                            <wje-menu-item manual aria-label="Ukážky IDSK">
                                Ukážky IDSK
                                <wje-menu slot="submenu" placement="bottom-start" aria-label="Ukážky IDSK">
                                    <wje-menu-item href="${site}pages/katalog.html">Všetky ukážky</wje-menu-item>
                                    <wje-menu-item href="${site}pages/sablony.html">Šablóny stránok</wje-menu-item>
                                    <wje-menu-item href="${site}pages/vzory.html">Vzory</wje-menu-item>
                                    <wje-menu-item href="${site}pages/komponenty.html">Komponenty</wje-menu-item>
                                    <wje-menu-item href="${site}pages/styly.html">Štýly a ikony</wje-menu-item>
                                    <wje-menu-item href="${site}pages/rozdiely.html">Rozdiely oproti IDSK</wje-menu-item>
                                </wje-menu>
                            </wje-menu-item>
                        </wje-menu>
                    </nav>
                </header>
                <wje-sliding-container
                    id="mobile"
                    variant="over"
                    direction="right"
                    max-width="min(320px, 100vw)"
                    animation-duration="180"
                    animation-easing="ease-out"
                    backdrop
                    backdrop-dismiss
                    hide-button
                    aria-label="Menu"
                >
                    <nav aria-label="Mobilná navigácia">
                        <div class="results">
                            <h2>Menu</h2>
                            <wje-button id="close" fill="link" color="primary" aria-label="Zavrieť menu">
                                <wje-icon name="x"></wje-icon>
                            </wje-button>
                        </div>
                        <h3>Profil</h3>
                        <wje-button id="demo-login" color="primary" fill="outline">
                            <wje-icon name="user" slot="start"></wje-icon>
                            Prihlásiť sa v ukážke
                        </wje-button>
                        <div id="mobile-profile" hidden>
                            <div class="demo-row">
                                <wje-icon name="user-circle"></wje-icon>
                                <div>
                                    Jana Lipová
                                    <small>Ukážkový profil</small>
                                </div>
                            </div>
                            <dl>
                                <dt>Číslo schránky</dt>
                                <dd>LB000042</dd>
                                <dt>Zastupovanie</dt>
                                <dd>Vo vlastnom mene</dd>
                            </dl>
                            <wje-button color="primary" fill="outline" href="${site}pages/podnety.html">
                                Moje podnety
                            </wje-button>
                            <wje-button color="primary" fill="link" data-switch-user>Prepnúť zastupovanie</wje-button>
                            <wje-button color="danger" fill="link" data-sign-out>Odhlásiť sa</wje-button>
                        </div>
                        <form id="drawer-search" role="search" aria-label="Vyhľadávanie v menu">
                            <wje-input
                                variant="standard"
                                label="Vyhľadávanie"
                                placeholder="Napr. parkovanie"
                            ></wje-input>
                            <wje-button fill="outline" color="primary" type="submit" aria-label="Vyhľadať službu">
                                <wje-icon name="search"></wje-icon>
                            </wje-button>
                        </form>
                        <div id="drawer-actions" hidden>
                            <h3>Akčný panel</h3>
                            <a href="${site}pages/podnet.html">
                                <wje-icon name="pencil"></wje-icon>
                                Pridať podnet
                            </a>
                            <a href="${site}pages/rezervacia.html">
                                <wje-icon name="calendar"></wje-icon>
                                Rezervovať termín
                            </a>
                        </div>
                        <h3>Navigácia</h3>
                        <wje-menu active aria-label="Hlavná navigácia">
                            <wje-menu-item href="${site}index.html">Domov</wje-menu-item>
                            <wje-menu-item href="${site}index.html#hladat">
                                <wje-icon slot="start" name="search"></wje-icon>
                                Vyhľadať službu
                            </wje-menu-item>
                            <wje-menu-item href="${site}index.html#sluzby">Všetky služby</wje-menu-item>
                            <wje-menu-item href="${site}pages/podnety.html">Zoznam podnetov</wje-menu-item>
                            <wje-menu-item href="${site}pages/podnet.html">Pridať podnet</wje-menu-item>
                            <wje-menu-item href="${site}pages/portal.html">Mestský portál</wje-menu-item>
                            <wje-menu-item href="${site}pages/rezervacia.html">Rezervácia návštevy</wje-menu-item>
                            <wje-menu-item href="${site}index.html#hodiny">Úradné hodiny</wje-menu-item>
                            <wje-menu-item href="${site}index.html#otazky">Časté otázky</wje-menu-item>
                            <wje-menu-item href="${site}index.html#kontakt">Kontakt</wje-menu-item>
                            <wje-menu-item href="${site}pages/katalog.html">Všetky ukážky</wje-menu-item>
                            <wje-menu-item href="${site}pages/sablony.html">Šablóny stránok</wje-menu-item>
                            <wje-menu-item href="${site}pages/vzory.html">Vzory</wje-menu-item>
                            <wje-menu-item href="${site}pages/komponenty.html">Komponenty</wje-menu-item>
                            <wje-menu-item href="${site}pages/styly.html">Štýly a ikony</wje-menu-item>
                            <wje-menu-item href="${site}pages/rozdiely.html">Rozdiely oproti IDSK</wje-menu-item>
                        </wje-menu>
                    </nav>
                </wje-sliding-container>
                `
            );
            for (const link of root.querySelectorAll('nav wje-menu-item[href]')) {
                const href = link.getAttribute('href');
                if (href === new URL(this.getAttribute('active') || location.href, document.baseURI).href)
                    link.setAttribute('aria-current', 'page');
            }
            const header = root.querySelector('header');
            const menu = root.querySelector('#menu');
            const mobile = root.querySelector('#mobile');
            setupHeaderDropdown(header.querySelector('.city-tools wje-dropdown'));

            const search = header.querySelector('form');
            const query = search.querySelector('wje-input');
            const submit = search.querySelector('wje-button');
            const suggestions = search.querySelector('wje-menu');

            const searchFor = value => {
                const target = new URL('index.html', site);
                if (value.trim()) target.searchParams.set('q', value.trim());
                target.hash = 'sluzby';
                location.assign(target);
            };
            function suggestServices() {
                const words = normalizeSearch(query.value.trim()).split(/\s+/);
                let matched = 0;
                for (const item of suggestions.children) {
                    const text = normalizeSearch(item.textContent + ' ' + item.dataset.keywords);
                    item.hidden = matched >= 5 || !words.every(word => text.includes(word));
                    if (!item.hidden) matched++;
                }
                suggestions.toggleAttribute('active', matched > 0);
            }
            function closeSearch() {
                query.hidden = true;
                suggestions.removeAttribute('active');
                submit.setAttribute('aria-expanded', 'false');
            }
            search.onsubmit = event => {
                event.preventDefault();
                if (query.hidden) {
                    query.hidden = false;
                    submit.setAttribute('aria-expanded', 'true');
                    suggestServices();
                    query.focus();
                    return;
                }
                searchFor(query.value);
            };
            query.addEventListener('wje-input:input', suggestServices);
            search.onkeydown = event => {
                if (event.key === 'Escape') {
                    closeSearch();
                    submit.focus();
                } else if (
                    event.target === query &&
                    !event.isComposing &&
                    ['Enter', 'ArrowDown'].includes(event.key)
                ) {
                    event.preventDefault();
                    if (event.key === 'Enter') search.requestSubmit();
                    else suggestions.querySelector('wje-menu-item:not([hidden])')?.focus();
                }
            };
            search.onfocusout = event => {
                if (event.relatedTarget && !search.contains(event.relatedTarget)) closeSearch();
            };
            document.addEventListener('pointerdown', event => {
                if (!query.hidden && !event.composedPath().includes(search)) closeSearch();
            });
            search.onclick = event => {
                if (event.target.closest('wje-menu-item')) closeSearch();
            };
            const drawerSearch = root.querySelector('#drawer-search');
            drawerSearch.onsubmit = event => {
                event.preventDefault();
                restoreFocus = false;
                mobile.close();
                searchFor(drawerSearch.querySelector('wje-input').value);
            };
            drawerSearch.onkeydown = event => {
                if (event.key === 'Enter' && !event.isComposing && event.target.matches('wje-input')) {
                    event.preventDefault();
                    drawerSearch.requestSubmit();
                }
            };
            const dismiss = root.querySelector('#close');
            const background = [header, ...document.querySelectorAll('body > :is(main,.skip,idsk-footer)')];
            let restoreFocus = false;
            let opener = menu;
            const profile = root.querySelector('#mobile-profile');
            const login = root.querySelector('#demo-login');
            const representation = profile.querySelector('dd:last-child');

            function showProfile(signedIn) {
                login.hidden = signedIn;
                profile.hidden = !signedIn;
                root.querySelector('#drawer-actions').hidden = !signedIn;
                representation.textContent = 'Vo vlastnom mene';
            }

            function signIn(signedIn) {
                header.dataset.signedIn = String(signedIn);
                if (header.contains(opener) && opener !== menu)
                    opener = header.querySelector(signedIn ? '[data-profile]' : '[data-login]');
            }

            login.onclick = () => {
                signIn(true);
                showProfile(true);
                profile.querySelector('wje-button').focus();
            };
            profile.querySelector('[data-switch-user]').onclick = () => {
                representation.textContent =
                    representation.textContent === 'Vo vlastnom mene'
                        ? 'Združenie Lipka'
                        : 'Vo vlastnom mene';
            };
            profile.querySelector('[data-sign-out]').onclick = () => {
                signIn(false);
                showProfile(false);
                login.focus();
            };

            const openMenu = (this.openMenu = (button, signedIn = false) => {
                opener = button;
                showProfile(signedIn);
                mobile.open();
            });
            header.querySelector('[data-login]').onclick = () => {
                signIn(true);
                openMenu(header.querySelector('[data-profile]'), true);
            };
            header.querySelector('[data-profile]').onclick = event => openMenu(event.currentTarget, true);
            this.showNavigation = () => {
                if (menu.offsetWidth) return menu.click();
                const item = header.querySelector('#nav wje-menu-item[manual]');
                item.scrollIntoView({ block: 'center' });
                item.focus();
                item.click();
            };
            menu.onclick = () =>
                openMenu(
                    menu,
                    header.dataset.signedIn === 'true' ||
                        (!header.dataset.signedIn && this.hasAttribute('service'))
                );
            mobile.addEventListener('wje-sliding-container:beforeOpen', () => {
                restoreFocus = true;
                menu.setAttribute('aria-expanded', 'true');
                for (const part of background) part.inert = true;
            });
            mobile.addEventListener('wje-sliding-container:open', () => {
                if (!mobile.contains(root.activeElement) || root.activeElement === mobile) dismiss.focus();
            });
            mobile.addEventListener('wje-sliding-container:beforeClose', () => {
                menu.setAttribute('aria-expanded', 'false');
                for (const part of background) part.inert = false;
            });
            mobile.addEventListener('wje-sliding-container:afterClose', () => {
                profile.hidden = true;
                if (restoreFocus) opener.focus();
            });
            dismiss.addEventListener('click', () => mobile.close());
            mobile.addEventListener('click', event => {
                if (event.target.closest('[href]')) {
                    restoreFocus = false;
                    mobile.close();
                }
            });
            matchMedia('(max-width: 760px)').addEventListener('change', event => {
                if (!event.matches) mobile.close();
            });

            document.addEventListener('keydown', event => {
                if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') mobile.close();
            });
        }
    }
);
