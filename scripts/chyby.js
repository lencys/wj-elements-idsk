wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const errors = root.querySelector('idsk-error-summary');
    root.querySelector('form').addEventListener('reset', () => errors.show([]));
    preview(root, () => {
        const problems = [];
        for (const field of root.querySelectorAll('[required]')) {
            if (field.checkValidity() && field.value.trim()) continue;
            problems.push([field, field.getAttribute('message-valuemissing')]);
        }
        errors.show(problems);
        return problems.length ? '' : 'Všetky povinné polia sú vyplnené.';
    });
});
