wjReady.then(() => {
    const root = document.querySelector('#example-body');
    for (const dialog of root.querySelectorAll('wje-dialog')) {
        const form = dialog.querySelector('form');
        const fields = [...form.querySelectorAll('wje-input')];
        const save = dialog.querySelector('[data-save]');
        function validate() {
            save.disabled = fields.some(
                field => !field.checkValidity() || (field.required && !field.value.trim())
            );
        }
        function submit() {
            validate();
            if (save.disabled) return;
            root.querySelector('[role="status"]').textContent =
                'Uložené v ukážke – ' +
                fields
                    .map(field => field.value.trim())
                    .filter(Boolean)
                    .join(', ');
            dialog.close();
        }
        form.addEventListener('input', validate);
        form.addEventListener('submit', event => {
            event.preventDefault();
            submit();
        });
        save.addEventListener('click', submit);
        dialog.querySelector('[data-reset]').addEventListener('click', () => {
            form.reset();
            validate();
            fields[0].focus();
        });
        for (const button of dialog.querySelectorAll('[data-close]')) {
            button.addEventListener('click', () => dialog.close());
        }
    }
});
