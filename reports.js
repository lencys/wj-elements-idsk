(() => {
    const page = document.querySelector('#podnety');
    const search = page.querySelector('wje-input');
    const status = page.querySelector('wje-select');
    const mine = page.querySelector('wje-checkbox');
    const list = page.querySelector('wje-list');
    const count = page.querySelector('#report-count');
    const empty = page.querySelector('#report-empty');
    const success = page.querySelector('#report-added');
    const states = {
        new: ['Prijatý', 'primary'],
        open: ['V riešení', 'warning'],
        done: ['Vyriešený', 'success']
    };
    const dateFormat = new Intl.DateTimeFormat('sk-SK', { dateStyle: 'long' });
    const fold = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
    const rows = [];

    function element(tag, text) {
        const node = document.createElement(tag);
        node.textContent = text;
        return node;
    }

    function addRow({ title, location, category, description, file, state, date }, own = false) {
        const row = document.createElement('div');
        row.setAttribute('role', 'listitem');
        const [label, color] = states[state];
        const badge = element('wje-badge', label);
        badge.setAttribute('color', color);
        const meta = element('p', [location, category, dateFormat.format(date)].join(' · '));
        meta.className = 'report-meta';
        row.append(element('h3', title), badge, meta, element('p', description));
        if (file) {
            const link = element('a', 'Stiahnuť prílohu – ' + file.name);
            link.href = URL.createObjectURL(file);
            link.download = file.name;
            row.append(link);
        }
        rows.push({ row, own, state, text: fold([title, location, category, description].join(' ')) });
        if (own) list.prepend(row);
        else list.append(row);
    }

    function filter() {
        const words = fold(search.value.trim()).split(/\s+/);
        const selected = status.value?.[0] || 'all';
        let visible = 0;
        for (const { row, own, state, text } of rows) {
            row.hidden = (mine.checked && !own) || (selected !== 'all' && selected !== state)
                || !words.every(word => text.includes(word));
            if (!row.hidden) visible++;
        }
        count.textContent = 'Zoznam podnetov (' + visible + ')';
        empty.hidden = visible > 0;
        empty.textContent = mine.checked && !rows.some(item => item.own)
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
    window.addEventListener('hashchange', () => {
        if (location.hash !== '#podnety') success.hidden = true;
    });

    window.addReport = report => {
        addRow({ ...report, state: 'new', date: new Date() }, true);
        clearFilters();
        success.hidden = false;
    };

    [
        ['Nesvieti lampa pri priechode', 'Lipová 12', 'Verejné osvetlenie', 'new', '2026-11-18',
            'Pri priechode oproti škole večer nesvieti pouličná lampa. Zastávka aj chodník sú v tme.'],
        ['Uvoľnená dlažba pred knižnicou', 'Námestie slobody 3', 'Cesty a chodníky', 'open', '2026-11-16',
            'Pri vchode do knižnice sa kývajú dve dlaždice. Po daždi sa pod nimi drží voda.'],
        ['Plný kontajner na papier', 'Javorová 7', 'Čistota a zeleň', 'done', '2026-11-15',
            'Modrý kontajner pri bytovkách je plný. Vedľa neho sa už niekoľko dní kopia kartónové škatule.'],
        ['Konáre nad cyklotrasou', 'Nábrežie pri starom moste', 'Čistota a zeleň', 'open', '2026-11-12',
            'Nízke konáre zasahujú do cyklotrasy v zákrute pod mostom. Prosím o ich orezanie.'],
        ['Poškodená lavička pri fontáne', 'Mestský park', 'Iné', 'done', '2026-11-09',
            'Na lavičke najbližšie k fontáne chýba doska na sedenie a zostali po nej dve skrutky.']
    ].forEach(([title, location, category, state, day, description]) => {
        addRow({ title, location, category, state, date: new Date(day + 'T12:00'), description });
    });
    count.textContent = 'Zoznam podnetov (' + rows.length + ')';
})();
