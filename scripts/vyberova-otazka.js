wjReady.then(() => {
    const root = document.querySelector('#example-body');
    previewForm(
        root,
        data =>
            ({
                desk: 'Príďte k okienku číslo 1 na prízemí radnice.',
                post: 'V ďalšom kroku skontrolujete ulicu, číslo domu a PSČ.'
            })[data.get('delivery')]
    );
});
