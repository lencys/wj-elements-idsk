wjElements.then(({ WJElement }) => {
    /**
     * @summary Municipal header with service search, navigation and a mobile profile drawer.
     * @attribute {string} active - Relative URL of the current menu destination.
     * @attribute {boolean} service - Use the service header and display its sample profile.
     * @augments WJElement
     * @tag idsk-header
     */
    class IdskHeader extends WJElement {
        className = 'IdskHeader';

        /** @returns {string[]} Attributes that update the rendered component. */
        static get observedAttributes() {
            return [];
        }

        /** Let WJElement create the open shadow root. */
        setupAttributes() {
            this.isShadowRoot = 'open';
        }

        /** Render the header markup and its local stylesheet.
         * @returns {DocumentFragment}
         */
        draw() {
            const site = new URL('../', idskBase).href;
            let template = document.createElement('template');
            template.innerHTML = `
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
            `;
            template.content.prepend(idskStyle(this));
            return template.content;
        }

        /** Set the active links and enable search, navigation and profile actions.
         * @param {ShadowRoot} root Header content.
         */
        afterDraw(root) {
            this.listeners = new AbortController();
            const active = new URL(this.getAttribute('active') || location.href, document.baseURI).href;
            for (let link of root.querySelectorAll('nav wje-menu-item[href]')) {
                if (link.getAttribute('href') !== active) continue;
                link.setAttribute('data-current', '');
                // The menu refreshes its items after drawing. Only the inner link has role="menuitem".
                link.parentElement.updateComplete
                    .then(() => link.updateComplete)
                    .then(() => link.native.setAttribute('aria-current', 'page'));
            }
            this.header = root.querySelector('header');
            this.menu = root.querySelector('#menu');
            this.mobile = root.querySelector('#mobile');
            this.opener = this.menu;
            this.profile = root.querySelector('#mobile-profile');
            this.login = root.querySelector('#demo-login');
            this.actions = root.querySelector('#drawer-actions');
            this.representation = this.profile.querySelector('dd:last-child');
            this.profileButton = this.header.querySelector('[data-profile]');
            this.loginButton = this.header.querySelector('[data-login]');
            this.navigation = this.header.querySelector('#nav wje-menu-item[manual]');
            setupHeaderDropdown(this.header.querySelector('.city-tools wje-dropdown'));
            this.setupSearch(root);
            this.setupProfile();
            this.setupMenu(root);
        }

        /** Remove document and media listeners when the header is redrawn or removed. */
        beforeDisconnect() {
            this.listeners?.abort();
            this.restoreBackground();
        }

        /** Enable suggestions on desktop and submit either search to the service directory.
         * @param {ShadowRoot} root Header content.
         */
        setupSearch(root) {
            let search = this.header.querySelector('form');
            let query = search.querySelector('wje-input');
            let submit = search.querySelector('wje-button');
            let suggestions = search.querySelector('wje-menu');
            let drawer = root.querySelector('#drawer-search');
            let field = drawer.querySelector('wje-input');

            /** Limit the suggestion menu to five matching municipal services. */
            function suggestServices() {
                let words = normalizeSearch(query.value.trim()).split(/\s+/);
                let matched = 0;
                for (let item of suggestions.children) {
                    let text = normalizeSearch(item.textContent + ' ' + item.dataset.keywords);
                    item.hidden = matched >= 5 || !words.every(word => text.includes(word));
                    if (!item.hidden) matched++;
                }
                suggestions.toggleAttribute('active', matched > 0);
            }

            /** Hide the suggestions and restore the search button. */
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
                } else {
                    this.searchFor(query.value);
                }
            };
            query.addEventListener('wje-input:input', suggestServices);
            search.onkeydown = event => {
                if (event.key === 'Escape') {
                    closeSearch();
                    submit.focus();
                } else if (event.target === query && !event.isComposing && ['Enter', 'ArrowDown'].includes(event.key)) {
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
            }, { signal: this.listeners.signal });
            search.onclick = event => {
                if (event.target.closest('wje-menu-item')) closeSearch();
            };
            drawer.onsubmit = event => {
                event.preventDefault();
                this.restoreFocus = false;
                this.mobile.close();
                this.searchFor(field.value);
            };
            drawer.onkeydown = event => {
                if (event.key === 'Enter' && !event.isComposing && event.target === field) {
                    event.preventDefault();
                    drawer.requestSubmit();
                }
            };
        }

        /** @param {string} value Service name or keywords from either search form. */
        searchFor(value) {
            let target = new URL('../index.html', idskBase);
            if (value.trim()) target.searchParams.set('q', value.trim());
            target.hash = 'sluzby';
            location.assign(target);
        }

        /** Connect the demo login, logout and representation controls. */
        setupProfile() {
            this.login.onclick = () => {
                this.signIn(true);
                this.showProfile(true);
                this.profile.querySelector('wje-button').focus();
            };
            this.profile.querySelector('[data-switch-user]').onclick = () => {
                this.representation.textContent =
                    this.representation.textContent === 'Vo vlastnom mene' ? 'Združenie Lipka' : 'Vo vlastnom mene';
            };
            this.profile.querySelector('[data-sign-out]').onclick = () => {
                this.signIn(false);
                this.showProfile(false);
                this.login.focus();
            };
            this.loginButton.onclick = () => {
                this.signIn(true);
                this.openMenu(this.profileButton, true);
            };
            this.profileButton.onclick = () => this.openMenu(this.profileButton, true);
        }

        /** @param {boolean} signedIn Show the sample profile and additional actions. */
        showProfile(signedIn) {
            this.login.hidden = signedIn;
            this.profile.hidden = !signedIn;
            this.actions.hidden = !signedIn;
            this.representation.textContent = 'Vo vlastnom mene';
        }

        /** @param {boolean} signedIn Update the desktop action and focus target. */
        signIn(signedIn) {
            this.header.dataset.signedIn = String(signedIn);
            if (this.header.contains(this.opener) && this.opener !== this.menu) {
                this.opener = signedIn ? this.profileButton : this.loginButton;
            }
        }

        /** Open the shared drawer from the header or a component example.
         * @param {HTMLElement} button Control to refocus after closing.
         * @param {boolean} [signedIn] Show the demo profile.
         */
        openMenu(button, signedIn = false) {
            this.opener = button;
            this.showProfile(signedIn);
            this.mobile.open();
        }

        /** Open the navigation appropriate for the current viewport. */
        showNavigation() {
            if (this.menu.offsetWidth) return this.menu.click();
            this.navigation.scrollIntoView({ block: 'center' });
            this.navigation.focus();
            this.navigation.click();
        }

        /** Restore only the elements disabled by this drawer. */
        restoreBackground() {
            for (let part of this.background || []) part.inert = false;
            this.background = [];
        }

        /** Manage drawer focus, keyboard dismissal and the mobile breakpoint.
         * @param {ShadowRoot} root Header content.
         */
        setupMenu(root) {
            let dismiss = root.querySelector('#close');
            let mobile = this.mobile;
            let menu = this.menu;
            let signal = this.listeners.signal;
            menu.onclick = () => {
                let signedIn = this.header.dataset.signedIn;
                this.openMenu(menu, signedIn === 'true' || (!signedIn && this.hasAttribute('service')));
            };
            mobile.addEventListener('wje-sliding-container:beforeOpen', () => {
                this.restoreFocus = true;
                menu.setAttribute('aria-expanded', 'true');
                this.background = [this.header, ...document.querySelectorAll('body > :is(main,.skip,idsk-footer):not([inert])')];
                for (let part of this.background) part.inert = true;
            });
            mobile.addEventListener('wje-sliding-container:open', () => {
                if (!mobile.contains(root.activeElement) || root.activeElement === mobile) dismiss.focus();
            });
            mobile.addEventListener('wje-sliding-container:beforeClose', () => {
                menu.setAttribute('aria-expanded', 'false');
                this.restoreBackground();
            });
            mobile.addEventListener('wje-sliding-container:afterClose', () => {
                this.profile.hidden = true;
                if (this.restoreFocus) this.opener.focus();
            });
            dismiss.addEventListener('click', () => mobile.close());
            mobile.addEventListener('click', event => {
                if (event.target.closest('[href]')) {
                    this.restoreFocus = false;
                    mobile.close();
                }
            });
            matchMedia('(max-width: 760px)').addEventListener('change', event => {
                if (!event.matches) mobile.close();
            }, { signal });
            document.addEventListener('keydown', event => {
                if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') mobile.close();
            }, { signal });
        }
    }

    WJElement.define('idsk-header', IdskHeader);
});
