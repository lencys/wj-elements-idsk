customElements.define(
    'idsk-footer',
    class extends HTMLElement {
        static observedAttributes = ['columns'];
        connectedCallback() {
            if (this.shadowRoot) return;
            const site = new URL('../', idskBase).href;
            const root = attachIdskShadow(
                this,
                `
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
                                <img src="${site}assets/state-sign.svg" width="33" height="41" alt="" />
                                <span>
                                    Lipový Brod
                                    <small>Mestský úrad</small>
                                </span>
                            </a>
                        </div>
                    </div>
                </footer>
                `
            );
            root.querySelector('#back-top').onclick = () => {
                document.querySelector('.skip')?.focus({ preventScroll: true });
                window.scrollTo(0, 0);
            };
            this.attributeChangedCallback();
        }
        get feedback() {
            return this.shadowRoot.querySelector('idsk-feedback-bar');
        }
        focusLinks() {
            this.scrollIntoView();
            this.shadowRoot.querySelector('nav:not([hidden]) a').focus({ preventScroll: true });
        }
        attributeChangedCallback() {
            if (!this.shadowRoot) return;
            const nav = this.shadowRoot.querySelector('.footer-columns');
            const count = Number(this.getAttribute('columns'));
            nav.hidden = !count;
            Array.from(nav.children).forEach((group, i) => (group.hidden = i >= count));
        }
    }
);
