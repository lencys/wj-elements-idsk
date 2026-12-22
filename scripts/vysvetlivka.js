wjReady.then(() => {
    const root = document.querySelector('#example-body');
    for (const popup of root.querySelectorAll('wje-popup')) {
        const trigger = popup.querySelector('wje-button');
        const placement = popup.getAttribute('placement');
        popup.addEventListener('wje-popup:show', () => {
            popup.setAttribute('placement', innerWidth < 960 ? 'bottom' : placement);
            trigger.setAttribute('aria-expanded', 'true');
        });
        popup.addEventListener('wje-popup:hide', () => trigger.setAttribute('aria-expanded', 'false'));
        popup.addEventListener('keydown', event => {
            if (event.key === 'Escape') popup.hide();
        });
        popup.addEventListener('focusout', () => popup.hide());
    }
});
