wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const panel = root.querySelector('.button-samples');
    const buttons = panel.querySelectorAll('wje-button');
    const size = root.querySelector('wje-select');
    const disabled = root.querySelector('wje-checkbox');
    size.addEventListener('wje-select:change', () => (panel.dataset.size = size.value[0] || 'large'));
    disabled.addEventListener('wje-toggle:change', () => {
        for (const button of buttons) button.toggleAttribute('disabled', disabled.checked);
    });
    for (const button of buttons) {
        button.onclick = () => {
            const name = button.label || button.textContent.trim();
            root.querySelector('[role="status"]').textContent =
                'Vyskúšali ste tlačidlo „' + name + '“. V ukážke sa nič neuložilo ani neodstránilo.';
        };
    }
});
