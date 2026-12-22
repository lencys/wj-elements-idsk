wjElements.then(({ WJElement, event }) => {
    /**
     * @summary Repeatable optional titles before or after a name.
     * @attribute {string} position - Use pred before the name or za after it.
     * @fires change - A title selection changed or a row was removed.
     * @augments WJElement
     * @tag idsk-title-fields
     */
    class IdskTitleFields extends WJElement {
        className = 'IdskTitleFields';

        /** @returns {string[]} Attributes that update the rendered component. */
        static get observedAttributes() {
            return [];
        }

        /** Let WJElement create the open shadow root. */
        setupAttributes() {
            this.isShadowRoot = 'open';
        }

        /** Set up the first title and the control for adding another one.
         * @returns {DocumentFragment}
         */
        draw() {
            let fragment = new DocumentFragment();
            let before = this.getAttribute('position') === 'pred';
            this.titleLabel = before ? 'Titul pred menom' : 'Titul za menom';
            this.titles = before
                ? ['Bc.', 'Mgr.', 'Ing.', 'MUDr.', 'JUDr.', 'PhDr.', 'doc.', 'prof.']
                : ['PhD.', 'CSc.', 'MBA', 'LL.M.', 'DiS.', 'DrSc.'];

            let actions = document.createElement('div');
            let add = document.createElement('wje-button');
            add.setAttribute('type', 'button');
            add.setAttribute('fill', 'outline');
            add.setAttribute('color', 'primary');
            add.setAttribute('aria-label', 'Pridať ďalší ' + this.titleLabel.toLowerCase());
            let icon = document.createElement('wje-icon');
            icon.setAttribute('name', 'plus');
            icon.slot = 'start';
            add.append(icon, 'Pridať ďalší titul');
            actions.append(add);
            fragment.append(idskStyle(this), actions);

            this.actions = actions;
            this.addButton = add;
            this.fields = [];
            this.insertField();
            return fragment;
        }

        /** Focus the newly rendered select after a user adds another title. */
        afterDraw() {
            this.addButton.addEventListener('click', async () => {
                let select = this.insertField();
                await select.updateComplete;
                select.focus();
            });
        }

        /** Add one WJ select before the action row.
         * @returns {HTMLElement} The new title selector.
         */
        insertField() {
            let row = document.createElement('div');
            row.classList.add('title-input');
            let select = document.createElement('wje-select');
            select.setAttribute('variant', 'standard');
            select.setAttribute('label', this.titleLabel + ' (nepovinné)');
            select.setAttribute('placeholder', 'Vyberte možnosť');
            select.setAttribute('clearable', '');
            for (let title of this.titles) {
                let option = document.createElement('wje-option');
                option.setAttribute('value', title);
                option.textContent = title;
                select.append(option);
            }
            select.addEventListener('wje-select:change', () => event.dispatchCustomEvent(this, 'change'));

            let remove = document.createElement('wje-button');
            remove.setAttribute('type', 'button');
            remove.setAttribute('fill', 'link');
            remove.setAttribute('color', 'danger');
            let icon = document.createElement('wje-icon');
            icon.setAttribute('name', 'trash');
            icon.slot = 'start';
            remove.append(icon, 'Odstrániť titul');
            remove.addEventListener('click', () => {
                row.remove();
                this.fields = this.fields.filter(field => field.select !== select);
                this.updateButtons();
                event.dispatchCustomEvent(this, 'change');
                this.addButton.focus();
            });

            row.append(select, remove);
            this.actions.before(row);
            this.fields.push({ select, remove });
            this.updateButtons();
            return select;
        }

        /** Number the remove buttons and keep the last remaining field. */
        updateButtons() {
            this.fields.forEach(({ remove }, index) => {
                remove.hidden = this.fields.length === 1;
                remove.setAttribute('aria-label', 'Odstrániť ' + this.titleLabel.toLowerCase() + ' č. ' + (index + 1));
            });
        }

        /** @returns {string[]} Selected titles in form order, excluding empty rows. */
        get value() {
            return this.fields.flatMap(field => field.select.value || []).filter(Boolean);
        }
    }

    WJElement.define('idsk-title-fields', IdskTitleFields);
});
