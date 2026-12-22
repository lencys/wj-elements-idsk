wjReady.then(() => {
    const form = document.querySelector('#hladat');
    const input = form.querySelector('wje-input');
    const reset = document.querySelector('#reset');
    const results = document.querySelector('#sluzby h2');
    const cards = [...document.querySelectorAll('.services a')];

    function filterServices() {
        const query = normalizeSearch(input.value.trim());
        const words = query.split(/\s+/);
        let count = 0;
        for (const card of cards) {
            const text = normalizeSearch(card.textContent + ' ' + card.dataset.keywords);
            card.hidden = !words.every(word => text.includes(word));
            if (!card.hidden) count++;
        }
        reset.hidden = !query;
        document.querySelector('#empty').hidden = count !== 0;
        results.textContent = !query
            ? 'Všetky služby'
            : count
              ? 'Nájdené služby (' + count + ')'
              : 'Nenašli sme žiadnu službu';
    }

    input.addEventListener('wje-input:input', filterServices);
    input.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.isComposing) {
            event.preventDefault();
            form.requestSubmit();
        }
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        filterServices();
        results.focus({ preventScroll: true });
        results.scrollIntoView({ block: 'start' });
    });
    reset.addEventListener('click', () => {
        input.value = '';
        filterServices();
        input.focus();
    });

    let value = new URLSearchParams(location.search).get('q');
    for (const card of cards) {
        card.addEventListener('click', () => {
            try {
                sessionStorage.setItem('lipovy-brod:search', input.value);
            } catch { /* The service link still works without storage. */ }
        });
    }
    try {
        if (!value && location.hash === '#sluzby') value = sessionStorage.getItem('lipovy-brod:search');
        sessionStorage.removeItem('lipovy-brod:search');
    } catch { /* Search also works without storage. */ }
    if (value) {
        input.value = value;
        filterServices();
    }
    if (location.hash === '#hladat') input.focus();
    if (location.hash === '#sluzby') results.focus({ preventScroll: true });
});
