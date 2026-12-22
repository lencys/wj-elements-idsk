wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const table = root.querySelector('table');
    const rows = [...table.tBodies];
    for (const button of table.querySelectorAll('[data-sort]')) {
        button.addEventListener('click', () => {
            const column = Number(button.dataset.sort);
            const cell = button.closest('th');
            const ascending = cell.getAttribute('aria-sort') !== 'ascending';
            for (const header of table.querySelectorAll('thead th')) header.removeAttribute('aria-sort');
            cell.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
            function value(index) {
                if (!column) return index;
                return Number(rows[index].rows[0].cells[column]?.textContent);
            }
            const sorted = rows.map((row, i) => ({ row, value: value(i) }));
            sorted.sort((a, b) => {
                if (Number.isNaN(a.value)) return 1;
                if (Number.isNaN(b.value)) return -1;
                return ascending ? a.value - b.value : b.value - a.value;
            });
            table.append(...sorted.map(item => item.row));
        });
    }
    for (const button of table.querySelectorAll('[aria-controls]')) {
        const detail = root.querySelector('#' + button.getAttribute('aria-controls'));
        button.addEventListener('click', () => {
            detail.hidden = !detail.hidden;
            button.setAttribute('aria-expanded', String(!detail.hidden));
        });
    }
});
