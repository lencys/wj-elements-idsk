wjReady.then(() => {
    const root = document.querySelector('#example-body');
    previewForm(root, data => [data.get('area'), data.get('place'), data.get('issue')].join(' · '));
});
