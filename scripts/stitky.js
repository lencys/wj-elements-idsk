wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const size = root.querySelector('wje-select');
    size.addEventListener('wje-select:change', () => {
        root.querySelector('.city-tags').dataset.size = size.value[0];
    });
    const filters = [...root.querySelectorAll('wje-button')];
    const rows = [...root.querySelectorAll('article')];
    root.querySelector('[role="group"]').addEventListener('click', () => {
        const selected = filters.map(button => button.getAttribute('value') === 'on');
        const active = selected.includes(true);
        rows.forEach((row, i) => (row.hidden = active && !selected[i]));
        root.querySelector('[role="status"]').textContent =
            'Zobrazené služby – ' + rows.filter(row => !row.hidden).length;
    });
});
