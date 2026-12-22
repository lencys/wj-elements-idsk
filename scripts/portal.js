wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const services = root.querySelector('#portal-services');
    const more = root.querySelector('[data-more]');
    more.onclick = () => {
        const expanded = !services.classList.toggle('compact');
        more.setAttribute('aria-expanded', expanded);
        more.textContent = expanded ? 'Zobraziť menej služieb' : 'Zobraziť viac služieb';
    };
    const toggle = root.querySelector('[data-simple]');
    toggle.onclick = () => {
        const on = root.querySelector('#portal-news').classList.toggle('simple-cards');
        toggle.setAttribute('aria-pressed', on);
        toggle.textContent = on ? 'Plné karty' : 'Zjednodušené karty';
    };
});
