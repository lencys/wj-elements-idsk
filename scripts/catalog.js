wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const field = root.querySelector('wje-input');
    if (!field) return;
    field.addEventListener('wje-input:input', () => {
        const query = normalizeSearch(field.value.trim());
        let count = 0;
        for (const section of root.querySelectorAll('.catalog-list')) {
            for (const item of section.querySelectorAll('li')) {
                item.hidden = !normalizeSearch(item.textContent).includes(query);
                if (!item.hidden) count++;
            }
            section.hidden = !section.querySelector('li:not([hidden])');
        }
        const result = root.querySelector('[role="status"]');
        result.hidden = !query;
        result.textContent = count
            ? 'Počet nájdených ukážok: ' + count
            : 'Žiadna zhoda. Zadajte iný názov alebo číslo.';
    });
});
