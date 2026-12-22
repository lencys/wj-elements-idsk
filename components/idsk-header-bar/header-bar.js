// Both the portal and the service preview use the same IDSK information bar.
customElements.define(
    'idsk-header-bar',
    class extends HTMLElement {
        connectedCallback() {
            if (this.shadowRoot) return;
            const root = attachIdskShadow(
                this,
                `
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
            </div>`
            );
            const about = root.querySelector('[data-info]');
            const info = root.getElementById('info');
            about.onclick = () => {
                about.focus({ preventScroll: true });
                info.hidden = !info.hidden;
                about.setAttribute('aria-expanded', String(!info.hidden));
            };
            const picker = root.querySelector('wje-dropdown');
            setupHeaderDropdown(picker);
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
                    picker.querySelector('[slot="trigger"]').focus();
                };
            }
            root.addEventListener('keydown', event => {
                if (event.key === 'Escape' && !picker.contains(event.target) && !info.hidden) {
                    about.click();
                }
            });
        }
    }
);

function setupHeaderDropdown(dropdown) {
    dropdown.addEventListener('wje-dropdown:open', () =>
        dropdown.querySelector('wje-menu-item:not([hidden])').focus()
    );
    dropdown.onkeydown = event => {
        if (event.key !== 'Escape') return;
        dropdown.onClose();
        dropdown.querySelector('[slot="trigger"]').focus();
    };
}
