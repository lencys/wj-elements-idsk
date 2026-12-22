window.translations ??= new Map([['sk-sk', {}]]);
// WJ 0.14 reads the maxLength property when it creates a textarea counter.
for (const field of document.querySelectorAll('wje-textarea[counter][maxlength]')) {
    field.maxLength = Number(field.getAttribute('maxlength'));
}

const wjReady = import('https://cdn.jsdelivr.net/npm/wj-elements@0.14.0/dist/wje-master.js').then(
    ({ Localizer }) => {
        Localizer.registerTranslation({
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
    }
);
function normalizeSearch(text) {
    return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}
