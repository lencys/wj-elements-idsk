wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const footer = document.querySelector('idsk-footer');
    const select = root.querySelector('wje-select');
    select.addEventListener('wje-select:change', () =>
        footer.setAttribute('columns', select.value?.[0] || 0)
    );
    root.querySelector('wje-button').onclick = () => footer.focusLinks();
});
