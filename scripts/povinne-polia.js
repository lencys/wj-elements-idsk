wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const status = root.querySelector('[role="status"]');
    const form = root.querySelector('form');
    const email = form.querySelector('[name="email"]');
    const required = [...form.querySelectorAll('wje-input[required]')];
    const toggle = root.querySelector('wje-toggle');
    toggle.addEventListener('wje-toggle:change', () => {
        form.querySelector('.required-legend').hidden = toggle.checked;
        for (const field of required) {
            field.classList.toggle('required-text', toggle.checked);
            const label = field === email ? 'E-mail' : 'Mesto';
            field.label = toggle.checked ? label + ' (povinné)' : label;
        }
    });
    form.addEventListener('input', () => (status.textContent = ''));
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!email.checkValidity() || !email.value.trim()) {
            status.textContent = email.validationMessage || 'Zadajte platnú e-mailovú adresu.';
            email.focus();
            return;
        }
        status.textContent = 'Povinné pole je vyplnené. Údaje sa nikam neposlali.';
    });
});
