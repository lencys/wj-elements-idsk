// Resolve local styles next to this script, including when opened via file://.
const idskScriptURL = document.currentScript.src;

function attachIdskShadow(host, styles, markup) {
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = markup;
    for (const name of ['element-base', ...styles]) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = new URL(name + '.css?v=20261222-5', idskScriptURL).href;
        root.append(link);
    }
    return root;
}

class IdskErrorSummary extends HTMLElement {
    constructor() {
        super();
        attachIdskShadow(this, ['error-summary'], `
            <wje-icon name="alert-triangle" aria-hidden="true"></wje-icon>
            <div>
                <h2>Skontrolujte vyplnené údaje</h2>
                <p>Vyberte chybu a prejdite na pole, ktoré treba opraviť.</p>
            </div>
            <ul></ul>`);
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

class IdskTitleFields extends HTMLElement {
    connectedCallback() {
        if (this.shadowRoot) return;
        const before = this.getAttribute('position') === 'pred';
        const label = before ? 'Titul pred menom' : 'Titul za menom';
        const options = before ? ['Bc.', 'Mgr.', 'Ing.', 'MUDr.', 'JUDr.', 'PhDr.', 'doc.', 'prof.'] : ['PhD.', 'CSc.', 'MBA', 'LL.M.', 'DiS.', 'DrSc.'];
        const root = attachIdskShadow(this, ['element-controls', 'title-fields'], `
            <div>
                <wje-button type="button" fill="outline" color="primary" aria-label="Pridať ďalší ${label.toLowerCase()}">
                    <wje-icon name="plus" slot="start"></wje-icon>Pridať ďalší titul
                </wje-button>
            </div>`);
        const add = root.querySelector('wje-button');
        root.addEventListener('wje-select:change', () => this.dispatchEvent(new Event('change', { bubbles: true })));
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
        return [...this.shadowRoot.querySelectorAll('wje-select')].flatMap(field => field.value || []).filter(Boolean);
    }
}

customElements.define('idsk-error-summary', IdskErrorSummary);
customElements.define('idsk-title-fields', IdskTitleFields);
