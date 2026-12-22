wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const button = root.querySelector('wje-button');
    const items = [...root.querySelectorAll('wje-accordion-item')];
    const allOpen = () => items.every(item => item.classList.contains('expanded'));
    function update() {
        const open = allOpen();
        button.querySelector('span').textContent = open ? 'Zatvoriť všetko' : 'Otvoriť všetko';
        button.querySelector('wje-icon').name = open ? 'chevrons-down-up' : 'selector';
        button.setAttribute('aria-expanded', open);
    }
    button.addEventListener('click', () => {
        const collapse = allOpen();
        for (const item of items) collapse ? item.collapse() : item.expand();
        update();
    });
    for (const event of ['wje-accordion-item:open', 'wje-accordion-item:close']) {
        root.addEventListener(event, () => queueMicrotask(update));
    }
});
