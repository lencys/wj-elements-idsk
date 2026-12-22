class IdskErrorSummary extends HTMLElement {
    constructor() {
        super();
        attachIdskShadow(
            this,
            `
            <wje-icon name="alert-triangle" aria-hidden="true"></wje-icon>
            <div>
                <h2>Skontrolujte vyplnené údaje</h2>
                <p>Vyberte chybu a prejdite na pole, ktoré treba opraviť.</p>
            </div>
            <ul></ul>`
        );
    }

    show(problems) {
        this.hidden = !problems.length;
        const list = this.shadowRoot.querySelector('ul');
        list.replaceChildren();
        if (this.hidden) return;
        for (const [field, message] of problems) {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.textContent = message;
            link.href = '#' + field.id;
            link.onclick = event => {
                event.preventDefault();
                field.scrollIntoView({ block: 'center' });
                (field.querySelector('wje-radio[checked], wje-radio') || field).focus();
            };
            item.append(link);
            list.append(item);
        }
        this.focus();
    }
}

customElements.define('idsk-error-summary', IdskErrorSummary);
