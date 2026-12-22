wjElements.then(({ WJElement }) => {
    /**
     * @summary Information about the demo and a language switch for the bar.
     * @augments WJElement
     * @tag idsk-header-bar
     */
    class IdskHeaderBar extends WJElement {
        className = 'IdskHeaderBar';

        /** @returns {string[]} Attributes that update the rendered component. */
        static get observedAttributes() {
            return [];
        }

        /** Let WJElement create the open shadow root. */
        setupAttributes() {
            this.isShadowRoot = 'open';
        }

        /** Render the header-bar markup and its local stylesheet.
         * @returns {DocumentFragment}
         */
        draw() {
            let template = document.createElement('template');
            template.innerHTML = `
                <div class="wrap controls">
                    <wje-button color="primary" fill="link" data-info aria-expanded="false" aria-controls="info">
                        <span><span data-en="Unofficial demo of" data-de="Inoffizielle Demo von">Neoficiálna ukážka mesta</span> <strong>Lipový Brod</strong></span>
                        <wje-icon slot="end" name="caret-down" filled></wje-icon>
                    </wje-button>
                    <wje-dropdown placement="bottom-end" offset="5">
                        <wje-button color="primary" fill="link" slot="trigger">
                            <span data-en="English" data-de="Deutsch">Slovenčina</span>
                            <wje-icon slot="end" name="caret-down" filled></wje-icon>
                        </wje-button>
                        <wje-menu active aria-label="Jazyk lišty">
                            <wje-menu-item lang="sk" hidden>Slovenčina</wje-menu-item>
                            <wje-menu-item lang="en">English</wje-menu-item>
                            <wje-menu-item lang="de">Deutsch</wje-menu-item>
                        </wje-menu>
                    </wje-dropdown>
                </div>
                <div class="wrap" id="info" hidden>
                    <div>
                        <strong data-en="About this website" data-de="Über diese Website">O tejto stránke</strong>
                        <p data-en="Lipový Brod is a fictional town. This WJ Elements demo uses the IDSK 3.2.0 design." data-de="Lipový Brod ist eine fiktive Stadt. Dieses Beispiel zeigt WJ Elements im Design von IDSK 3.2.0.">Lipový Brod je vymyslené mesto. Na jeho stránke si môžete vyskúšať WJ Elements v dizajne IDSK 3.2.0.</p>
                    </div>
                    <div>
                        <strong data-en="Use sample data" data-de="Nur Testdaten verwenden">Použite vymyslené údaje</strong>
                        <p data-en="Reports stay in your browser. The language switch applies only to this bar." data-de="Meldungen bleiben in Ihrem Browser. Die Sprachwahl gilt nur für diese Leiste.">Podnety zostávajú v prehliadači. Výber jazyka sa vzťahuje len na túto lištu.</p>
                    </div>
                    <a href="https://github.com/lencys/wj-elements-idsk" data-en="Source code on GitHub" data-de="Quellcode auf GitHub">Zdrojový kód ukážky na GitHube</a>
                </div>
            `;
            template.content.prepend(idskStyle(this));
            return template.content;
        }

        /** Enable the information toggle and language selection.
         * @param {ShadowRoot} root Information bar content.
         */
        afterDraw(root) {
            const about = root.querySelector('[data-info]');
            const info = root.getElementById('info');
            about.onclick = () => {
                about.focus({ preventScroll: true });
                info.hidden = !info.hidden;
                about.setAttribute('aria-expanded', String(!info.hidden));
            };
            const picker = root.querySelector('wje-dropdown');
            setupHeaderDropdown(picker);
            const trigger = picker.querySelector('[slot="trigger"]');
            const texts = root.querySelectorAll('[data-en]');
            for (const text of texts) text.dataset.sk = text.textContent;
            for (const item of picker.querySelectorAll('wje-menu-item')) {
                item.onclick = () => {
                    this.lang = item.lang;
                    for (const text of texts) text.textContent = text.dataset[this.lang];
                    picker.querySelector('wje-menu-item[hidden]').hidden = false;
                    item.hidden = true;
                    item.parentElement.setAttribute(
                        'aria-label',
                        { sk: 'Jazyk lišty', en: 'Bar language', de: 'Sprache der Leiste' }[this.lang]
                    );
                    trigger.focus();
                };
            }
            this.handleEscape = event => {
                if (event.key === 'Escape' && !picker.contains(event.target) && !info.hidden) {
                    about.click();
                }
            };
            root.addEventListener('keydown', this.handleEscape);
        }

        /** The shadow root survives a redraw. Detach the old keyboard handler. */
        beforeDisconnect() {
            this.context.removeEventListener('keydown', this.handleEscape);
        }
    }

    WJElement.define('idsk-header-bar', IdskHeaderBar);
});
