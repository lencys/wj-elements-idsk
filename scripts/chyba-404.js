wjReady.then(() => {
    const root = document.querySelector('#example-body');
    root.querySelector('[data-restart]').onclick = startAgain;
    root.querySelector('[data-back]').onclick = () => {
        if (document.referrer && new URL(document.referrer).origin === location.origin) history.back();
        else location.assign('portal.html');
    };
    root.querySelector('[data-report-problem]').onclick = () =>
        document.querySelector('idsk-footer').feedback.showReport();
});
