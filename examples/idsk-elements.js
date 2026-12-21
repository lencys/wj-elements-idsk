// IDSK groups existing WJ fields into a summary and repeatable title rows.
class IdskErrorSummary extends HTMLElement {
    show(problems) {
        this.hidden = !problems.length;
        this.replaceChildren();
        if (this.hidden) return;
        this.innerHTML = `
            <wje-icon name="alert-triangle" aria-hidden="true"></wje-icon>
            <div>
                <h2>Skontrolujte vyplnené údaje</h2>
                <p>Vyberte chybu a prejdite na pole, ktoré treba opraviť.</p>
            </div>
            <ul></ul>`;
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
            this.querySelector('ul').append(item);
        }
        this.focus();
    }
}

class IdskTitleFields extends HTMLElement {
    connectedCallback() {
        if (this.children.length) return;
        const before = this.getAttribute('position') === 'pred';
        const label = before ? 'Titul pred menom' : 'Titul za menom';
        const options = before ? ['Bc.', 'Mgr.', 'Ing.', 'MUDr.', 'JUDr.', 'PhDr.', 'doc.', 'prof.'] : ['PhD.', 'CSc.', 'MBA', 'LL.M.', 'DiS.', 'DrSc.'];
        this.innerHTML = `<div><wje-button type="button" fill="outline" color="primary" aria-label="Pridať ďalší ${label.toLowerCase()}"><wje-icon name="plus" slot="start"></wje-icon>Pridať ďalší titul</wje-button></div>`;
        const add = this.querySelector('wje-button');
        const refresh = () => {
            const rows = this.querySelectorAll('.title-input');
            rows.forEach((row, i) => {
                const remove = row.querySelector('wje-button');
                remove.hidden = rows.length === 1;
                remove.setAttribute('aria-label', 'Odstrániť ' + label.toLowerCase() + ' č. ' + (i + 1));
            });
        };
        const insert = () => {
            const row = document.createElement('div');
            row.className = 'demo-row title-input';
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
            this.insertBefore(row, add.parentElement);
            refresh();
            return row.querySelector('wje-select');
        };
        add.onclick = () => insert().focus();
        insert();
    }

    get value() {
        return [...this.querySelectorAll('wje-select')].flatMap(field => field.value || []).filter(Boolean);
    }
}

customElements.define('idsk-error-summary', IdskErrorSummary);
customElements.define('idsk-title-fields', IdskTitleFields);
