wjReady.then(() => {
    const root = document.querySelector('#example-body');
    root.querySelector('wje-checkbox').addEventListener('wje-toggle:change', () => {
        for (const section of root.querySelectorAll('section')) section.append(section.firstElementChild);
    });
});
