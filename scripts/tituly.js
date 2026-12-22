wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const form = root.querySelector('form');
    const status = root.querySelector('[role="status"]');
    const [before, after] = root.querySelectorAll('idsk-title-fields');
    for (const event of ['change', 'wje-input:input']) {
        form.addEventListener(event, () => (status.textContent = ''));
    }
    form.onsubmit = event => {
        event.preventDefault();
        const names = [...form.querySelectorAll('wje-input[name]')].map(field => field.value.trim());
        const name = [...before.value, ...names].filter(Boolean).join(' ');
        status.textContent = names.some(Boolean) ? [name, ...after.value].join(', ') : 'Zadajte meno.';
    };
});
