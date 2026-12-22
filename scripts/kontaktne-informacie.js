wjReady.then(() => {
    const root = document.querySelector('#example-body');
    previewForm(root, data => [data.get('phone'), data.get('email')].join(' · '));
});
