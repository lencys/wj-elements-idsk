wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const status = root.querySelector('[role="status"]');
    for (const summary of root.querySelectorAll('[data-summary]')) {
        const values = summary.querySelectorAll('dd');
        const edit = summary.querySelector('wje-button');
        const form = summary.nextElementSibling;
        const fields = [...form.querySelectorAll('wje-input, wje-checkbox')];
        const error = form.querySelector('[role="alert"]');
        const empty = summary.querySelector('p');
        function close() {
            form.hidden = true;
            summary.hidden = false;
            edit.focus();
        }
        edit.addEventListener('click', () => {
            form.reset();
            fields.forEach((field, i) => {
                if (field.matches('wje-checkbox')) field.checked = !values[i].hidden;
                else field.value = values[i].textContent;
            });
            summary.hidden = true;
            if (error) error.hidden = true;
            status.hidden = true;
            form.hidden = false;
            fields[0].focus();
        });
        form.querySelector('[type="button"]').addEventListener('click', close);
        form.addEventListener('submit', event => {
            event.preventDefault();
            const invalid = fields.find(
                field => field.matches('wje-input') && (!field.value.trim() || !field.checkValidity())
            );
            if (invalid) {
                error.textContent = invalid.getAttribute('message');
                error.hidden = invalid.hasAttribute('invalid');
                invalid.focus();
                return;
            }
            fields.forEach((field, i) => {
                if (field.matches('wje-checkbox')) {
                    values[i].previousElementSibling.hidden = !field.checked;
                    values[i].hidden = !field.checked;
                } else values[i].textContent = field.value.trim();
            });
            if (empty) empty.hidden = fields.some(field => field.checked);
            close();
            status.textContent = empty ? 'Prílohy v ukážke sú upravené.' : 'Kontakt v ukážke je upravený.';
            status.hidden = false;
        });
    }
});
