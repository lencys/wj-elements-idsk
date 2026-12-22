// Compatibility for published links to the old single-page demo. Only loaded on index.html.
const oldPages = {
    'idsk-1-01': 'hlavicka',
    'idsk-1-02': 'pata',
    'idsk-1-03': 'tlacidlo',
    'idsk-1-04': 'cookie-lista',
    'idsk-1-05': 'textove-pole',
    'idsk-1-06': 'viacriadkove-pole',
    'idsk-1-07': 'vyber',
    'idsk-1-08': 'checkbox',
    'idsk-1-09': 'radio',
    'idsk-1-10': 'chyby',
    'idsk-1-11': 'subory',
    'idsk-1-12': 'akordeon',
    'idsk-1-13': 'navigacia',
    'idsk-1-14': 'informacna-lista',
    'idsk-1-15': 'spatna-vazba',
    'idsk-1-16': 'oznamovacia-lista',
    'idsk-1-17': 'karticka',
    'idsk-1-18': 'razcestnik',
    'idsk-1-19': 'datova-lista',
    'idsk-1-20': 'vysvetlivka',
    'idsk-1-21': 'oddelovac',
    'idsk-1-22': 'povinne-polia',
    'idsk-1-23': 'zalozky',
    'idsk-1-24': 'dialog',
    'idsk-1-25': 'stitky',
    'idsk-1-26': 'krokovnik',
    'idsk-1-27': 'odkaz',
    'idsk-1-28': 'tabulka',
    'idsk-1-29': 'strankovanie',
    'idsk-1-30': 'spat-hore',
    'idsk-1-31': 'preskocit',
    'idsk-1-32': 'bocny-obsah',
    'idsk-2-01': 'obal',
    'idsk-2-02': 'sekcia',
    'idsk-2-03': 'kroky',
    'idsk-2-04': 'vyberova-otazka',
    'idsk-2-05': 'zaskrtavacia-otazka',
    'idsk-2-06': 'skupina-poli',
    'idsk-2-07': 'adresa',
    'idsk-2-08': 'kontaktne-informacie',
    'idsk-2-09': 'akordeonovy-zoznam',
    'idsk-2-10': 'hlavna-sekcia',
    'idsk-2-11': 'obsahova-sekcia',
    'idsk-2-12': 'odkazova-sekcia',
    'idsk-2-13': 'kartova-mriezka',
    'idsk-2-14': 'razcestnikova-mriezka',
    'idsk-2-15': 'zhrnutie',
    'idsk-2-16': 'vyhlasenie',
    'idsk-3-01': 'menu',
    'idsk-3-02': 'tituly',
    'idsk-3-03': 'cookies',
    'idsk-3-04': 'chyba-404',
    'idsk-3-05': 'odoslane',
    'idsk-3-06': 'rezervacia',
    'idsk-3-07': 'sprievod',
    'idsk-3-08': 'kontrola',
    'idsk-3-09': 'portal',
    'idsk-3-10': 'pristupnost',
    katalog: 'katalog',
    styly: 'styly',
    rozdiely: 'rozdiely',
    mapa: 'mapa',
    metodika: 'metodika',
    oznamy: 'oznamy',
    bezpecnost: 'bezpecnost',
    sukromie: 'sukromie',
    sablony: 'sablony',
    vzory: 'vzory',
    komponenty: 'komponenty',
    pobyt: 'pobyt',
    parkovanie: 'parkovanie',
    odpad: 'odpad',
    matrika: 'matrika',
    dane: 'dane',
    stavby: 'stavby',
    skolky: 'skolky',
    pomoc: 'pomoc',
    podnet: 'podnet',
    podnety: 'podnety',
    'idsk-3-04-sluzba': 'chyba-sluzby'
};
function redirectBookmark() {
    const id = location.hash.slice(1);
    if (!id) return;
    if (Object.hasOwn(oldPages, id)) location.replace('pages/' + oldPages[id] + '.html');
    else if (id.startsWith('styly-')) location.replace('pages/styly.html' + location.hash);
    else {
        const checkAnchor = () => {
            if (!document.getElementById(id)) location.replace('pages/chyba-404.html');
        };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', checkAnchor);
        else checkAnchor();
    }
}
redirectBookmark();
window.addEventListener('hashchange', redirectBookmark);
