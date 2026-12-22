wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const [paging, rows] = root.querySelectorAll('wje-checkbox');
    const grid = root.querySelector('.pattern-grid');
    const cards = [...grid.children];
    const more = root.querySelector('wje-button');
    const pager = root.querySelector('wje-pagination');
    const [narrow, wide] = pager.getAttribute('page-size-options').split(',').map(Number);
    const size = matchMedia('(max-width: 760px)').matches ? narrow : wide;
    pager.pageSize = size;
    let expanded = false;
    function update() {
        const start = paging.checked ? pager.page * pager.pageSize : 0;
        const count = paging.checked ? pager.pageSize : expanded ? cards.length : size;
        cards.forEach((card, i) => {
            card.hidden = i < start || i >= start + count;
            card.classList.toggle('pattern-first', i === start);
        });
        grid.classList.toggle('pattern-wide', rows.checked);
        more.hidden = paging.checked;
        more.textContent = expanded ? 'Zobraziť menej' : 'Zobraziť viac';
        more.setAttribute('aria-expanded', expanded);
        pager.parentElement.hidden = !paging.checked;
    }
    paging.addEventListener('wje-toggle:change', update);
    rows.addEventListener('wje-toggle:change', update);
    more.addEventListener('click', () => {
        expanded = !expanded;
        update();
        if (expanded) cards[size].focus();
    });
    pager.addEventListener('wje-pagination:page-change', update);
    update();
});
