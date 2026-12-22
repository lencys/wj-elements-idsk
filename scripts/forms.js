function hints(form) {
    for (const tip of form.querySelectorAll('wje-tooltip')) {
        tip.addEventListener('focusin', () => tip.onShow());
        tip.addEventListener('focusout', () => tip.onHide());
        tip.addEventListener('keydown', event => {
            if (event.key === 'Escape') tip.onHide();
        });
        tip.addEventListener('click', event => {
            event.preventDefault();
            tip.onShow();
        });
    }
}

function preview(root, describe) {
    const form = root.querySelector('form');
    const status = root.querySelector('[role="status"]');
    form.addEventListener('submit', event => {
        event.preventDefault();
        status.textContent = describe();
        status.hidden = !status.textContent;
    });
    form.addEventListener('reset', () => (status.hidden = true));
}

function previewForm(root, result, setup) {
    const form = root.querySelector('form');
    const error = form.querySelector('.pattern-group > [role="alert"]');
    const status = form.querySelector('[role="status"]');
    hints(form);
    function clear() {
        status.hidden = true;
        error.hidden = true;
    }
    for (const event of [
        'reset',
        'input',
        'wje-radio-group:change',
        'wje-toggle:change',
        'wje-select:change'
    ]) {
        form.addEventListener(event, clear);
    }
    setup?.(form);
    form.addEventListener('submit', event => {
        event.preventDefault();
        clear();
        const data = new FormData(form);
        const invalid = [
            ...form.querySelectorAll(
                'wje-input, wje-textarea, wje-select, wje-radio-group, wje-checkbox[required]'
            )
        ].find(
            field =>
                !field.disabled &&
                ((field.hasAttribute('required') && !data.get(field.name)?.trim()) ||
                    (field.matches('wje-input, wje-checkbox') && !field.checkValidity()))
        );
        const summary = invalid ? '' : result(data);
        if (!summary) {
            if (invalid?.matches('wje-input[invalid], wje-checkbox[invalid]')) {
                invalid.focus();
                return;
            }
            error.textContent =
                invalid?.getAttribute('message') ||
                invalid?.getAttribute('message-valuemissing') ||
                form.querySelector('[data-error]')?.dataset.error ||
                'Skontrolujte povinné polia.';
            error.hidden = false;
            error.focus();
            return;
        }
        status.textContent = summary;
        status.hidden = false;
    });
}
