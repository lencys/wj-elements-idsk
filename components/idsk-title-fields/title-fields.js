class IdskTitleFields extends HTMLElement {
    connectedCallback() {
        if (this.shadowRoot) return;
        const before = this.getAttribute('position') === 'pred';
        const label = before ? 'Titul pred menom' : 'Titul za menom';
        const options = before
            ? ['Bc.', 'Mgr.', 'Ing.', 'MUDr.', 'JUDr.', 'PhDr.', 'doc.', 'prof.']
            : ['PhD.', 'CSc.', 'MBA', 'LL.M.', 'DiS.', 'DrSc.'];
        const root = attachIdskShadow(
            this,
            `
            <div>
                <wje-button type="button" fill="outline" color="primary" aria-label="Pridať ďalší ${label.toLowerCase()}">
                    <wje-icon name="plus" slot="start"></wje-icon>Pridať ďalší titul
                </wje-button>
            </div>`
        );
        const add = root.querySelector('wje-button');
        root.addEventListener('wje-select:change', () =>
            this.dispatchEvent(new Event('change', { bubbles: true }))
        );
        const refresh = () => {
            const rows = root.querySelectorAll('.title-input');
            rows.forEach((row, i) => {
                const remove = row.querySelector('wje-button');
                remove.hidden = rows.length === 1;
                remove.setAttribute('aria-label', 'Odstrániť ' + label.toLowerCase() + ' č. ' + (i + 1));
            });
        };
        const insert = () => {
            const row = document.createElement('div');
            row.className = 'title-input';
            row.innerHTML = `
                <wje-select variant="standard" label="${label} (nepovinné)" placeholder="Vyberte možnosť" clearable>
                    ${options.map(title => `<wje-option value="${title}">${title}</wje-option>`).join('')}
                </wje-select>
                <wje-button type="button" fill="link" color="danger"><wje-icon slot="start" name="trash"></wje-icon>Odstrániť titul</wje-button>`;
            row.querySelector('wje-button').onclick = () => {
                row.remove();
                refresh();
                this.dispatchEvent(new Event('change', { bubbles: true }));
                add.focus();
            };
            root.insertBefore(row, add.parentElement);
            refresh();
            return row.querySelector('wje-select');
        };
        add.onclick = async () => {
            const field = insert();
            await field.updateComplete;
            requestAnimationFrame(() => field.focus());
        };
        insert();
    }

    get value() {
        return [...this.shadowRoot.querySelectorAll('wje-select')]
            .flatMap(field => field.value || [])
            .filter(Boolean);
    }
}

customElements.define('idsk-title-fields', IdskTitleFields);
