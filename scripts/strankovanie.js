wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const pager = root.querySelector('wje-pagination');
    const size = root.querySelector('wje-select');
    const input = root.querySelector('wje-input');
    const form = root.querySelector('form');
    const error = root.querySelector('[role="alert"]');
    const dates = new Intl.DateTimeFormat('sk-SK', { dateStyle: 'medium', timeZone: 'UTC' });
    const collections = ['Papier na Lipovej ulici', 'Plasty na Mostnej ulici', 'Sklo na Námestí slobody'];
    const results = root.querySelector('[data-results]');

    function update(focus) {
        const start = pager.page * pager.pageSize;
        const count = Math.min(pager.pageSize, pager.totalItems - start);
        results.replaceChildren(
            ...Array.from({ length: count }, (_, i) => {
                const item = start + i;
                const row = root.querySelector('template').content.firstElementChild.cloneNode(true);
                row.querySelector('strong').textContent = dates.format(
                    Date.UTC(2027, 0, 4 + Math.floor(item / 3) * 7 + (item % 3))
                );
                row.append(' ' + collections[item % 3]);
                return row;
            })
        );
        root.querySelector('[role="status"]').textContent =
            `Zobrazené termíny ${start + 1} – ${start + count} zo ${pager.totalItems}`;
        input.value = '';
        input.removeAttribute('aria-invalid');
        input.removeAttribute('aria-describedby');
        input.querySelector('wje-icon').hidden = true;
        error.hidden = true;
        if (focus) root.querySelector('h2').focus();
    }
    pager.addEventListener('wje-pagination:page-change', () => update(true));
    input.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || event.isComposing) return;
        event.preventDefault();
        form.requestSubmit();
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        const page = Number(input.value);
        const last = Math.ceil(pager.totalItems / pager.pageSize);
        if (!/^\d+$/.test(input.value.trim()) || page < 1 || page > last) {
            input.setAttribute('aria-invalid', 'true');
            input.setAttribute('aria-describedby', 'page-error');
            input.querySelector('wje-icon').hidden = false;
            error.textContent = `Zadajte číslo strany od 1 do ${last}.`;
            error.hidden = false;
            input.focus();
            return;
        }
        pager.page = page - 1;
        update(true);
    });
    size.addEventListener('wje-select:change', () => {
        pager.page = 0;
        pager.pageSize = Number(size.value[0]);
        update(true);
    });
    update(false);
});
