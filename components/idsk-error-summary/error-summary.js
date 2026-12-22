wjElements.then(({ WJElement }) => {
    /**
     * @summary List form validation errors with links to the affected controls.
     * @augments WJElement
     * @tag idsk-error-summary
     */
    class IdskErrorSummary extends WJElement {
        className = 'IdskErrorSummary';

        /** @returns {string[]} Attributes that update the rendered component. */
        static get observedAttributes() {
            return [];
        }

        /** Let WJElement create the open shadow root. */
        setupAttributes() {
            this.isShadowRoot = 'open';
        }

        /** Create the summary once and retain the list for subsequent form submissions.
         * @returns {DocumentFragment}
         */
        draw() {
            let fragment = new DocumentFragment();
            let icon = document.createElement('wje-icon');
            icon.setAttribute('name', 'alert-triangle');
            icon.setAttribute('aria-hidden', 'true');

            let intro = document.createElement('div');
            let title = document.createElement('h2');
            title.textContent = 'Skontrolujte vyplnené údaje';
            let description = document.createElement('p');
            description.textContent = 'Vyberte chybu a prejdite na pole, ktoré treba opraviť.';
            intro.append(title, description);
            let list = document.createElement('ul');
            fragment.append(idskStyle(this), icon, intro, list);

            this.list = list;
            return fragment;
        }

        /** List failed checks, or hide the summary after successful validation.
         * @param {Array<[HTMLElement, string]>} problems Field and validation message pairs.
         */
        show(problems) {
            this.hidden = !problems.length;
            this.list.replaceChildren();
            if (this.hidden) return;
            let fragment = new DocumentFragment();
            for (let [field, message] of problems) {
                let item = document.createElement('li');
                let link = document.createElement('a');
                link.textContent = message;
                link.href = '#' + field.id;
                link.addEventListener('click', event => {
                    event.preventDefault();
                    field.scrollIntoView({ block: 'center' });
                    (field.querySelector('wje-radio[checked], wje-radio') || field).focus();
                });
                item.append(link);
                fragment.append(item);
            }
            this.list.append(fragment);
            this.focus();
        }
    }

    WJElement.define('idsk-error-summary', IdskErrorSummary);
});
