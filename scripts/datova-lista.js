wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const form = root.querySelector('form');
    const row = root.querySelector('.data-row');
    const edit = root.querySelector('[data-edit]');
    const undo = root.querySelector('[data-undo]');
    const values = row.querySelectorAll('dd');
    const fields = [...form.querySelectorAll('wje-input')];
    const error = form.querySelector('[role="alert"]');
    function showRow() {
        form.hidden = undo.parentElement.hidden = true;
        row.hidden = false;
        edit.focus();
    }
    edit.addEventListener('click', () => {
        error.hidden = true;
        fields.forEach((field, index) => (field.value = values[index].textContent));
        row.hidden = true;
        form.hidden = false;
        fields[0].focus();
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        const invalid = fields.find(field => !field.checkValidity() || !field.value.trim());
        if (invalid) {
            error.hidden = false;
            invalid.focus();
            return;
        }
        fields.forEach((field, index) => (values[index].textContent = field.value.trim()));
        showRow();
    });
    root.querySelector('[data-cancel]').addEventListener('click', showRow);
    root.querySelector('[data-remove]').addEventListener('click', () => {
        row.hidden = true;
        undo.parentElement.hidden = false;
        undo.focus();
    });
    undo.addEventListener('click', showRow);
});
