wjElements.then(({ WJElement }) => {
    /**
     * @summary Form navigation with a WJ accordion and progress bar.
     * @attribute {number} current - One-based index of the current step.
     * @attribute {boolean} expanded - Show the step list.
     * @slot - Links in step order, ending with the summary.
     * @augments WJElement
     * @tag idsk-stepper
     */
    class IdskStepper extends WJElement {
        className = 'IdskStepper';

        /** @returns {string[]} Attributes that update the rendered component. */
        static get observedAttributes() {
            return ['current', 'expanded'];
        }

        /** Let WJElement create the open shadow root. */
        setupAttributes() {
            this.isShadowRoot = 'open';
        }

        /** Build the progress indicator and the navigation slots.
         * @returns {DocumentFragment}
         */
        draw() {
            let fragment = new DocumentFragment();
            let accordion = document.createElement('wje-accordion');
            let item = document.createElement('wje-accordion-item');
            item.classList.toggle('expanded', this.hasAttribute('expanded'));

            let headline = document.createElement('span');
            headline.slot = 'headline';
            let arrow = document.createElement('wje-icon');
            arrow.setAttribute('name', 'chevron-down');
            arrow.setAttribute('aria-hidden', 'true');
            let label = document.createElement('span');
            let count = document.createElement('span');
            label.append('Krok ', count);
            let progress = document.createElement('wje-progress-bar');
            progress.setAttribute('aria-label', 'Priebeh formulára');
            progress.setAttribute('stroke', '10');
            progress.setAttribute('linecap', 'round');
            headline.append(arrow, label, progress);

            let nav = document.createElement('nav');
            nav.slot = 'content';
            nav.setAttribute('aria-label', 'Kroky formulára');
            let title = document.createElement('strong');
            title.textContent = 'Prejsť na krok:';
            let list = document.createElement('ol');
            nav.append(title, list);
            item.append(headline, nav);
            accordion.append(item);
            fragment.append(idskStyle(this), accordion);

            this.item = item;
            this.countLabel = count;
            this.progressBar = progress;
            this.list = list;
            this.buildSteps();
            return fragment;
        }

        /** Keep the host in sync with the accordion and with links added by the page. */
        afterDraw() {
            this.item.addEventListener('wje-accordion-item:open', () => this.setAttribute('expanded', ''));
            this.item.addEventListener('wje-accordion-item:close', () => this.removeAttribute('expanded'));
            this.observer = new MutationObserver(() => this.buildSteps());
            this.observer.observe(this, { childList: true });
        }

        /** Stop watching links before a redraw or removal. */
        beforeDisconnect() {
            this.observer?.disconnect();
            this.item = null;
            this.steps = null;
        }

        /** Update the existing accordion without losing the focused link.
         * @param {string} name Attribute name.
         * @param {string|null} previous Old value.
         * @param {string|null} value New value.
         */
        attributeChangedCallback(name, previous, value) {
            if (previous === value || !this.item) return;
            if (name === 'current') {
                this.updateSteps();
            } else if (this.item.classList.contains('expanded') !== (value !== null)) {
                if (value === null) this.item.collapse();
                else this.item.expand();
            }
        }

        /** Assign one slot per link so its URL and listeners remain in the page. */
        buildSteps() {
            let fragment = new DocumentFragment();
            this.steps = [];
            for (let link of this.querySelectorAll(':scope > a')) {
                let row = document.createElement('li');
                let marker = document.createElement('span');
                marker.setAttribute('aria-hidden', 'true');
                let slot = document.createElement('slot');
                slot.name = link.slot = 'step-' + (this.steps.length + 1);
                row.append(slot, marker);
                fragment.append(row);
                this.steps.push({ link, row, marker });
            }
            this.list.replaceChildren(fragment);
            this.updateSteps();
        }

        /** @param {boolean[]} values Explicit completion flags in link order. */
        set completed(values) {
            this.completedSteps = values;
            if (this.steps) this.updateSteps();
        }

        /** @returns {boolean[]|undefined} Completion flags provided by the form. */
        get completed() {
            return this.completedSteps;
        }

        /** Reflect the current step, completion flags and summary in the existing rows. */
        updateSteps() {
            let count = this.steps.length;
            let requested = parseInt(this.getAttribute('current'), 10) || 1;
            let current = Math.min(count, Math.max(1, requested));
            this.countLabel.textContent = `${current}/${count}`;
            this.progressBar.setAttribute('progress', count ? Math.round((100 * current) / count) : 0);

            this.steps.forEach(({ link, row, marker }, i) => {
                if (i + 1 === current) link.setAttribute('aria-current', 'step');
                else link.removeAttribute('aria-current');
                row.classList.toggle('current', i + 1 === current);
                let done = this.completed ? this.completed[i] : i + 1 < current;
                let icon = i + 1 === count ? 'list-details' : done ? 'check' : '';
                if (!icon) {
                    marker.textContent = i + 1;
                } else if (marker.firstElementChild?.getAttribute('name') !== icon) {
                    let symbol = document.createElement('wje-icon');
                    symbol.setAttribute('name', icon);
                    marker.replaceChildren(symbol);
                }
            });
        }
    }

    WJElement.define('idsk-stepper', IdskStepper);
});
