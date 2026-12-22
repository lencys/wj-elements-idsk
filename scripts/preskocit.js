wjReady.then(() => {
    const root = document.querySelector('#example-body');
    root.querySelector('wje-button').addEventListener('click', () => {
        window.scrollTo(0, 0);
        document.querySelector('.skip').focus({ preventScroll: true });
    });
});
