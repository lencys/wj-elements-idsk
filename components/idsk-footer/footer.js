wjElements.then(({ WJElement }) => {
    /**
     * @summary Shared footer with back-to-top, feedback and navigation.
     * @attribute {number} columns - Number of optional navigation groups to show.
     * @augments WJElement
     * @tag idsk-footer
     */
    class IdskFooter extends WJElement {
        className = 'IdskFooter';

        /** @returns {string[]} Attributes that update the rendered component. */
        static get observedAttributes() {
            return ['columns'];
        }

        /** Let WJElement create the open shadow root. */
        setupAttributes() {
            this.isShadowRoot = 'open';
        }

        /** Render the footer markup and its local stylesheet.
         * @returns {DocumentFragment}
         */
        draw() {
            const site = new URL('../', idskBase).href;
            let template = document.createElement('template');
            template.innerHTML = `
                <div class="wrap back-row">
                    <wje-button id="back-top" color="primary">
                        <wje-icon name="arrow-up" slot="start"></wje-icon>
                        Späť hore
                    </wje-button>
                </div>
                <idsk-feedback-bar id="feedback"></idsk-feedback-bar>
                <footer>
                    <div class="wrap">
                        <nav class="footer-columns" aria-label="Navigácia v päte" hidden>
                            <div>
                                <h2>Služby mesta</h2>
                                <a href="${site}pages/pobyt.html">Trvalý pobyt</a>
                                <a href="${site}pages/matrika.html">Matrika</a>
                                <a href="${site}pages/parkovanie.html">Parkovanie</a>
                                <a href="${site}pages/odpad.html">Odvoz odpadu</a>
                                <a href="${site}pages/dane.html">Miestne dane</a>
                                <a href="${site}pages/stavby.html">Stavby</a>
                            </div>
                            <div>
                                <h2>Mestský úrad</h2>
                                <a href="${site}index.html#hodiny">Úradné hodiny</a>
                                <a href="${site}index.html#kontakt">Kontakt</a>
                                <a href="${site}index.html#otazky">Časté otázky</a>
                                <a href="${site}pages/rezervacia.html">Rezervácia návštevy</a>
                            </div>
                            <div>
                                <h2>Podnety</h2>
                                <a href="${site}pages/podnet.html">Pridať podnet</a>
                                <a href="${site}pages/podnety.html">Zoznam podnetov</a>
                            </div>
                            <div>
                                <h2>Ukážky IDSK</h2>
                                <a href="${site}pages/katalog.html">Katalóg</a>
                                <a href="${site}pages/komponenty.html">Komponenty</a>
                                <a href="${site}pages/vzory.html">Vzory</a>
                                <a href="${site}pages/sablony.html">Šablóny stránok</a>
                            </div>
                        </nav>
                        <nav aria-label="Odkazy v päte">
                            <a href="${site}pages/pristupnost.html">Vyhlásenie o prístupnosti</a>
                            <a href="${site}index.html#kontakt">Kontakt</a>
                            <a href="${site}oznamy.xml">RSS</a>
                            <a href="${site}pages/mapa.html">Mapa sídla</a>
                            <a href="${site}pages/metodika.html">Metodické usmernenia</a>
                            <a href="${site}pages/oznamy.html">Oznamy</a>
                            <a href="${site}pages/bezpecnost.html">Základné zásady bezpečnosti</a>
                            <a href="${site}pages/cookies.html">Nastavenia cookies</a>
                            <a href="${site}pages/sukromie.html">Ochrana osobných údajov</a>
                        </nav>
                        <div class="footer-identity">
                            <div>
                                <p>Prevádzkovateľom je mesto Lipový Brod.</p>
                                <p>Správca je Mestský úrad Lipový Brod.</p>
                            </div>
                            <a class="city-logo" href="${site}index.html">
                                <img src="${site}assets/state-sign-mono.svg" width="33" height="41" alt="" />
                                <span>
                                    Lipový Brod
                                    <small>Mestský úrad</small>
                                </span>
                            </a>
                        </div>
                    </div>
                </footer>
            `;
            template.content.prepend(idskStyle(this));
            return template.content;
        }

        /** Wire the back-to-top button and apply the initial column count.
         * @param {ShadowRoot} root Footer content.
         */
        afterDraw(root) {
            this.feedbackBar = root.querySelector('idsk-feedback-bar');
            this.groups = root.querySelector('.footer-columns');
            this.links = root.querySelector('nav:last-of-type a');
            this.firstGroupLink = this.groups.querySelector('a');
            this.updateColumns();
            root.querySelector('#back-top').addEventListener('click', () => {
                document.querySelector('.skip')?.focus({ preventScroll: true });
                window.scrollTo(0, 0);
            });
        }

        /** @returns {HTMLElement} The shared feedback bar for page actions. */
        get feedback() {
            return this.feedbackBar;
        }

        /** Focus the first visible navigation link. */
        focusLinks() {
            this.scrollIntoView();
            let link = this.groups.hidden ? this.links : this.firstGroupLink;
            link.focus({ preventScroll: true });
        }

        /** Keep any draft feedback when switching the navigation layout. */
        attributeChangedCallback() {
            if (this.groups) this.updateColumns();
        }

        /** Hide the optional link groups beyond the selected column count. */
        updateColumns() {
            let count = Number(this.getAttribute('columns'));
            this.groups.hidden = !count;
            Array.from(this.groups.children).forEach((group, i) => (group.hidden = i >= count));
        }
    }

    WJElement.define('idsk-footer', IdskFooter);
});
