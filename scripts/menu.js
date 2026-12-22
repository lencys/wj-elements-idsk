wjReady.then(() => {
    const root = document.querySelector('#example-body');
    for (const button of root.querySelectorAll('wje-button')) {
        button.onclick = () =>
            document.querySelector('idsk-header').openMenu(button, button.hasAttribute('fill'));
    }
});
