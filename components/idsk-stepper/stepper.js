class IdskStepper extends HTMLElement {
    static observedAttributes = ['current', 'expanded'];

    constructor() {
        super();
        const root = attachIdskShadow(
            this,
            `
            <wje-accordion>
                <wje-accordion-item>
                    <span slot="headline">
                        <wje-icon name="chevron-down" aria-hidden="true"></wje-icon>
                        <span>Krok <span></span></span>
                        <wje-progress-bar aria-label="Priebeh formulára" stroke="10" linecap="round" progress="0"></wje-progress-bar>
                    </span>
                    <nav slot="content" aria-label="Kroky formulára">
                        <strong>Prejsť na krok:</strong>
                        <ol></ol>
                    </nav>
                </wje-accordion-item>
            </wje-accordion>`
        );
        this.item = root.querySelector('wje-accordion-item');
        this.item.addEventListener('wje-accordion-item:open', () => this.toggleAttribute('expanded', true));
        this.item.addEventListener('wje-accordion-item:close', () => this.removeAttribute('expanded'));
        this.observer = new MutationObserver(() => this.buildSteps());
    }

    connectedCallback() {
        this.buildSteps();
        this.observer.observe(this, { childList: true });
    }

    disconnectedCallback() {
        this.observer.disconnect();
    }

    attributeChangedCallback(name, previous, value) {
        if (previous === value) return;
        if (name === 'expanded') {
            // Declarative markup can precede the WJ module.
            if (!this.item.matches(':defined')) this.item.classList.toggle('expanded', value !== null);
            else if (value !== null) this.item.expand();
            else this.item.collapse();
        } else if (this.links) {
            this.updateSteps();
        }
    }

    buildSteps() {
        this.links = [...this.querySelectorAll(':scope > a')];
        const list = this.shadowRoot.querySelector('ol');
        list.replaceChildren();
        this.links.forEach((link, index) => {
            const row = document.createElement('li');
            const marker = document.createElement('span');
            marker.setAttribute('aria-hidden', 'true');
            const slot = document.createElement('slot');
            // Keep the original links, including their destinations and click handlers.
            slot.name = link.slot = 'step-' + (index + 1);
            row.append(slot, marker);
            list.append(row);
        });
        this.updateSteps();
    }

    set completed(values) {
        this.completedSteps = values;
        if (this.links) this.updateSteps();
    }

    get completed() {
        return this.completedSteps;
    }

    updateSteps() {
        const count = this.links.length;
        const requested = parseInt(this.getAttribute('current'), 10) || 1;
        const current = Math.min(count, Math.max(1, requested));
        this.shadowRoot.querySelector('[slot="headline"] span span').textContent = `${current}/${count}`;
        const progress = count ? Math.round((100 * current) / count) : 0;
        this.shadowRoot.querySelector('wje-progress-bar').setAttribute('progress', progress);

        const rows = this.shadowRoot.querySelector('ol').children;
        this.links.forEach((link, i) => {
            if (i + 1 === current) link.setAttribute('aria-current', 'step');
            else link.removeAttribute('aria-current');
            rows[i].classList.toggle('current', i + 1 === current);
            const marker = rows[i].querySelector('span');
            const done = this.completed ? this.completed[i] : i + 1 < current;
            const icon = i + 1 === count ? 'list-details' : done ? 'check' : '';
            if (!icon) {
                marker.textContent = i + 1;
            } else if (marker.firstElementChild?.getAttribute('name') !== icon) {
                const symbol = document.createElement('wje-icon');
                symbol.setAttribute('name', icon);
                marker.replaceChildren(symbol);
            }
        });
    }
}

customElements.define('idsk-stepper', IdskStepper);
