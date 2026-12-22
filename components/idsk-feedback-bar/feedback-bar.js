wjElements.then(({ WJElement }) => {
    /**
     * @summary Collect a local response or open a draft issue report.
     * @augments WJElement
     * @tag idsk-feedback-bar
     */
    class IdskFeedbackBar extends WJElement {
        className = 'IdskFeedbackBar';

        /** @returns {string[]} Attributes that update the rendered component. */
        static get observedAttributes() {
            return [];
        }

        /** Let WJElement create the open shadow root. */
        setupAttributes() {
            this.isShadowRoot = 'open';
            this.setAriaState({ role: 'region', label: 'Lišta spätnej väzby' });
        }

        /** Render the feedback-bar markup and its local stylesheet.
         * @returns {DocumentFragment}
         */
        draw() {
            let template = document.createElement('template');
            template.innerHTML = `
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
                </div>
            `;
            template.content.prepend(idskStyle(this));
            return template.content;
        }

        /** Connect the response buttons and validate the optional report.
         * @param {ShadowRoot} root Feedback controls rendered by WJElement.
         */
        afterDraw(root) {
            this.question = root.querySelector('fieldset');
            this.thanks = root.querySelector('[data-thanks]');
            this.message = this.thanks.querySelector('span');
            this.report = root.querySelector('[data-report]');
            this.form = root.querySelector('form');
            this.text = this.form.querySelector('wje-textarea');
            this.yes = root.querySelector('[data-yes]');

            for (let choice of this.question.querySelectorAll('wje-button')) {
                choice.addEventListener('click', () => this.confirmFeedback('Ďakujeme, že nám pomáhate zlepšovať kvalitu portálu.'));
            }
            this.report.addEventListener('click', () => this.toggleReport());
            root.querySelector('[data-back]').addEventListener('click', () => this.toggleReport());
            this.form.addEventListener('submit', event => {
                event.preventDefault();
                if (!this.text.checkValidity() || !this.text.value.trim()) return this.text.focus();
                this.reset();
                this.confirmFeedback('Ďakujeme za upozornenie. Oznámenie zostalo len v ukážke.');
            });
        }

        /** @param {string} message Local confirmation shown in place of the question. */
        confirmFeedback(message) {
            this.question.hidden = true;
            this.thanks.hidden = false;
            this.message.textContent = message;
            this.thanks.focus();
        }

        /** Return focus to the report button when collapsing the form. */
        toggleReport() {
            if (this.form.hidden) return this.showReport();
            this.form.hidden = true;
            this.report.setAttribute('aria-expanded', 'false');
            this.report.focus();
        }

        /** Open the report from the feedback bar or from a related page action. */
        showReport() {
            this.form.hidden = false;
            this.report.setAttribute('aria-expanded', 'true');
            this.form.scrollIntoView({ block: 'center' });
            this.text.focus();
        }

        /** Restore the question and clear the draft.
         * @param {{focus?: boolean}} [options] Focus the first response when requested.
         */
        reset({ focus = false } = {}) {
            this.question.hidden = false;
            this.thanks.hidden = true;
            this.report.setAttribute('aria-expanded', 'false');
            this.form.hidden = true;
            this.form.reset();
            if (focus) this.yes.focus();
        }
    }

    WJElement.define('idsk-feedback-bar', IdskFeedbackBar);
});
