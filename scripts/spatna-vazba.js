wjReady.then(() => {
    const root = document.querySelector('#example-body');
    root.querySelector('[data-edit]').onclick = () => {
        document.querySelector('idsk-footer').feedback.reset({ focus: true });
    };
});
