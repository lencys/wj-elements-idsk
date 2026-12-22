wjReady.then(() => {
    const root = document.querySelector('#example-body');
    hints(root);
    const input = root.querySelector('#field-fault');
    const note = root.querySelector('#fault-note');
    // Keep the supplementary text before the WJ validation message.
    input.addEventListener('invalid', () => input.querySelector('[slot="error"]').prepend(note));
    function restoreNote() {
        if (input.contains(note)) input.parentElement.append(note);
    }
    input.addEventListener('input', restoreNote);
    input.form.addEventListener('reset', restoreNote);
    preview(root, () => {
        if (input.checkValidity() && input.value.trim()) return input.value.trim();
        input.focus();
        return input.value?.length ? 'Opíšte poruchu.' : '';
    });
});
