wjReady.then(() => {
    const exampleView = document.querySelector('#example');
    const previewProperties = {
        color: 'backgroundColor',
        'input-radius': 'borderRadius',
        'card-radius': 'borderRadius',
        ring: 'outline',
        shadow: 'boxShadow',
        space: 'width',
        family: 'fontFamily',
        size: 'fontSize',
        weight: 'fontWeight',
        line: 'lineHeight'
    };

    // Read component overrides on the actual host, including the menu's shadow.
    function updateStyleValues() {
        const theme = getComputedStyle(document.documentElement);
        for (const code of exampleView.querySelectorAll('.color-scale code')) {
            code.nextElementSibling.textContent = theme.getPropertyValue(code.textContent.trim()).trim();
        }
        const rem = parseFloat(theme.fontSize);
        const width = exampleView.querySelector('#example-body').clientWidth;
        const gap = theme.getPropertyValue('--wje-spacing-large').trim();
        const rows = [...exampleView.querySelectorAll('.token-table tbody tr')];
        const values = rows.map(row => {
            const scope =
                row.dataset.scope &&
                (row.dataset.scope.startsWith('#nav')
                    ? document.querySelector('idsk-header').shadowRoot
                    : document
                ).querySelector(row.dataset.scope);
            const style = scope ? getComputedStyle(scope) : theme;
            return style.getPropertyValue(row.querySelector('th code').textContent).trim();
        });
        exampleView.querySelector('[data-content-width]').textContent = width.toLocaleString('sk-SK') + ' px';
        exampleView.querySelector('[data-service-gap]').textContent = gap.replace('px', ' px');
        rows.forEach((row, i) => {
            const value = values[i];
            const text = value.endsWith('rem') ? `${value} (${parseFloat(value) * rem}px)` : value;
            const cell = row.querySelector('td code');
            if (cell.textContent === text) return;
            cell.textContent = text;
            const preview = row.querySelector('[data-preview]');
            const property = previewProperties[preview.dataset.preview];
            if (property) preview.style[property] = value;
        });
    }

    window.addEventListener('resize', () => {
        if (!exampleView.hidden && exampleView.dataset.page === 'styly') updateStyleValues();
    });

    updateStyleValues();
});
