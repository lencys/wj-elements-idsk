wjReady.then(() => {
    const root = document.querySelector('#example-body');
    previewForm(
        root,
        data => data.get('confirmed') === 'yes' && 'Vyhlásenie ste potvrdili iba v tejto ukážke.'
    );
});
