window.translations ??= new Map([['sk-sk', {}]]);
// WJ 0.14 reads the maxLength property when it creates a textarea counter.
for (const field of document.querySelectorAll('wje-textarea[counter][maxlength]')) {
    field.maxLength = Number(field.getAttribute('maxlength'));
}

const wjElements = import('https://cdn.jsdelivr.net/npm/wj-elements@0.14.0/dist/wje-master.js').then(
    elements => {
        elements.Localizer.registerTranslation({
            code: 'sk-sk',
            'wj.stepper.button.previous': 'Späť',
            'wj.stepper.button.next': 'Ďalej',
            'wj.stepper.button.finish': 'Potvrdiť',
            'wj.pagination.prev': 'Predchádzajúca strana',
            'wj.pagination.next': 'Nasledujúca strana',
            'wj.pagination.itemsPerPage': 'Zobrazené položky',
            'wj.pagination.of': 'z',
            'wj.file.upload.error.file.too.large': 'Vyberte fotografiu s veľkosťou najviac 5 MB.',
            'wj.file.upload.error.max.files': 'Vybrali ste priveľa súborov. Skontrolujte uvedený limit.',
            'wj.file.upload.error.invalid.type': 'Vyberte fotografiu vo formáte JPG alebo PNG.'
        });
        return elements;
    },
    error => {
        // Keep the original links and text accessible if the CDN is unavailable.
        document.documentElement.setAttribute('data-wj-unavailable', '');
        throw error;
    }
);

// The page can use the IDSK methods and shadow content after the first WJ draw.
const wjReady = wjElements.then(async () => {
    const hosts = [...document.querySelectorAll(':not(:defined)')].filter(el => el.localName.startsWith('idsk-'));
    await Promise.all(hosts.map(async host => {
        await customElements.whenDefined(host.localName);
        await host.updateComplete;
    }));
});

/** @param {string} text Service or catalogue text.
 * @returns {string} Lowercase search text without diacritics.
 */
function normalizeSearch(text) {
    return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}
