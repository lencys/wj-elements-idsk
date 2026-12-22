class IdskFeedbackBar extends HTMLElement {
    connectedCallback() {
        if (this.shadowRoot) return;
        this.setAttribute('role', 'region');
        this.setAttribute('aria-label', 'Lišta spätnej väzby');
        const root = attachIdskShadow(this, ['element-controls', 'feedback'], `
            <div class="wrap">
                <div class="feedback-row">
                    <fieldset>
                        <legend>Boli tieto informácie pre Vás užitočné?</legend>
                        <div class="feedback-actions">
                            <wje-button color="primary" fill="outline" data-yes>Áno</wje-button>
                            <wje-button color="primary" fill="outline" data-no>Nie</wje-button>
                        </div>
                    </fieldset>
                    <div data-thanks role="status" tabindex="-1" hidden>
                        <wje-icon name="circle-check" aria-hidden="true"></wje-icon>
                        <span></span>
                    </div>
                    <wje-button color="primary" fill="link" data-report aria-controls="feedback-report" aria-expanded="false">Oznámte chybu</wje-button>
                </div>
                <form id="feedback-report" novalidate hidden>
                    <wje-textarea variant="standard" name="feedback" rows="3" counter required label="Čo na stránke nefunguje?"
                        message-valuemissing="Opíšte chybu." placeholder="Napríklad odkaz na úradné hodiny"></wje-textarea>
                    <p>Vynechajte osobné údaje. V ukážke sa odpoveď nikam neodošle.</p>
                    <div class="report-actions">
                        <wje-button color="primary" type="submit">Potvrdiť oznámenie</wje-button>
                        <wje-button color="primary" type="button" fill="link" data-back>Späť</wje-button>
                    </div>
                </form>
            </div>`);

        const question = root.querySelector('fieldset');
        const thanks = root.querySelector('[data-thanks]');
        const report = root.querySelector('[data-report]');
        const form = root.querySelector('form');
        const text = form.querySelector('wje-textarea');
        function confirmFeedback(message) {
            question.hidden = true;
            thanks.hidden = false;
            thanks.querySelector('span').textContent = message;
            thanks.focus();
        }
        for (const choice of question.querySelectorAll('wje-button')) {
            choice.onclick = () => confirmFeedback('Ďakujeme, že nám pomáhate zlepšovať kvalitu portálu.');
        }
        report.onclick = root.querySelector('[data-back]').onclick = () => {
            if (form.hidden) return this.showReport();
            form.hidden = true;
            report.setAttribute('aria-expanded', 'false');
            report.focus();
        };
        form.onsubmit = event => {
            event.preventDefault();
            if (!text.checkValidity() || !text.value.trim()) return text.focus();
            this.reset();
            confirmFeedback('Ďakujeme za upozornenie. Oznámenie zostalo len v ukážke.');
        };
    }

    showReport() {
        const root = this.shadowRoot;
        const form = root.querySelector('form');
        form.hidden = false;
        root.querySelector('[data-report]').setAttribute('aria-expanded', 'true');
        form.scrollIntoView({ block: 'center' });
        form.querySelector('wje-textarea').focus();
    }

    reset({ focus = false } = {}) {
        const root = this.shadowRoot;
        root.querySelector('fieldset').hidden = false;
        root.querySelector('[data-thanks]').hidden = true;
        root.querySelector('[data-report]').setAttribute('aria-expanded', 'false');
        const form = root.querySelector('form');
        form.hidden = true;
        form.reset();
        if (focus) root.querySelector('[data-yes]').focus();
    }
}

customElements.define('idsk-feedback-bar', IdskFeedbackBar);
