class IdskFeedbackBar extends HTMLElement {
    connectedCallback() {
        if (this.children.length) return;
        this.setAttribute('role', 'region');
        this.setAttribute('aria-label', 'Lišta spätnej väzby');
        const reportId = (this.id || 'feedback') + '-report';
        this.innerHTML = `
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
                    <wje-button color="primary" fill="link" data-report aria-controls="${reportId}" aria-expanded="false">Oznámte chybu</wje-button>
                </div>
                <form class="demo-form" id="${reportId}" novalidate hidden>
                    <wje-textarea variant="standard" name="feedback" rows="3" counter required label="Čo na stránke nefunguje?"
                        message-valuemissing="Opíšte chybu." placeholder="Napríklad odkaz na úradné hodiny"></wje-textarea>
                    <p>Vynechajte osobné údaje. V ukážke sa odpoveď nikam neodošle.</p>
                    <div class="demo-row">
                        <wje-button color="primary" type="submit">Potvrdiť oznámenie</wje-button>
                        <wje-button color="primary" type="button" fill="link" data-back>Späť</wje-button>
                    </div>
                </form>
            </div>`;

        const question = this.querySelector('fieldset');
        const thanks = this.querySelector('[data-thanks]');
        const report = this.querySelector('[data-report]');
        const form = this.querySelector('form');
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
        report.onclick = this.querySelector('[data-back]').onclick = () => {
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
        const form = this.querySelector('form');
        form.hidden = false;
        this.querySelector('[data-report]').setAttribute('aria-expanded', 'true');
        form.scrollIntoView({ block: 'center' });
        form.querySelector('wje-textarea').focus();
    }

    reset() {
        this.querySelector('fieldset').hidden = false;
        this.querySelector('[data-thanks]').hidden = true;
        this.querySelector('[data-report]').setAttribute('aria-expanded', 'false');
        const form = this.querySelector('form');
        form.hidden = true;
        form.reset();
    }
}

customElements.define('idsk-feedback-bar', IdskFeedbackBar);
