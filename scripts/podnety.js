wjReady.then(() => {
    const page = document.querySelector('#podnety');
    const search = page.querySelector('wje-input');
    const status = page.querySelector('wje-select');
    const mine = page.querySelector('wje-checkbox');
    const list = page.querySelector('wje-list');
    const count = page.querySelector('#report-count');
    const empty = page.querySelector('#report-empty');
    const success = page.querySelector('#report-added');

    const rows = [];
    for (const report of (readDemo('reports') || []).reverse()) {
        const row = page.querySelector('template').content.firstElementChild.cloneNode(true);
        row.querySelector('h3').textContent = report.title;
        row.querySelector('.report-meta').textContent = [
            report.location,
            report.category,
            new Intl.DateTimeFormat('sk-SK', { dateStyle: 'long' }).format(report.date)
        ].join(' · ');
        row.querySelector('p:last-of-type').textContent = report.description;
        const a = row.querySelector('a');
        if (report.file) {
            a.href = URL.createObjectURL(report.file);
            a.download = report.file.name;
            a.textContent = 'Stiahnuť prílohu – ' + report.file.name;
        } else a.remove();
        list.prepend(row);
    }
    for (const row of list.querySelectorAll('[role="listitem"]')) {
        rows.push({
            row,
            own: row.hasAttribute('data-own'),
            state: row.dataset.state,
            text: normalizeSearch(row.textContent)
        });
    }
    function filter() {
        const words = normalizeSearch(search.value.trim()).split(/\s+/);
        const selected = status.value?.[0] || 'all';
        let visible = 0;
        for (const { row, own, state, text } of rows) {
            row.hidden =
                (mine.checked && !own) ||
                (selected !== 'all' && selected !== state) ||
                !words.every(word => text.includes(word));
            if (!row.hidden) visible++;
        }
        count.textContent = 'Zoznam podnetov (' + visible + ')';
        empty.hidden = visible > 0;
        empty.textContent =
            mine.checked && !rows.some(item => item.own)
                ? 'V tejto ukážke ste zatiaľ nepridali žiadny podnet.'
                : 'Nenašli sme žiadny podnet. Zmeňte hľadaný výraz alebo zrušte filtre.';
        success.hidden = true;
    }

    function clearFilters() {
        search.value = '';
        mine.checked = false;
        status.clearSelections();
        filter();
    }

    search.addEventListener('wje-input:input', filter);
    status.addEventListener('wje-select:change', filter);
    mine.addEventListener('wje-toggle:change', filter);
    page.querySelector('.report-filters wje-button').addEventListener('click', () => {
        clearFilters();
        search.focus();
    });

    filter();
    if (location.search === '?added=1' && rows.some(item => item.own)) {
        success.hidden = false;
        history.replaceState(null, '', location.href.split('?')[0]);
    }
});
