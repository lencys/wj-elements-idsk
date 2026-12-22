wjReady.then(() => {
    const root = document.querySelector('#example-body');
    previewForm(root, data =>
        data
            .getAll('waste')
            .filter(value => value !== 'off')
            .join('. ')
    );
});
