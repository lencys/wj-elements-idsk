function setupNotFound(root) {
    root.querySelector('[data-restart]').onclick = restartReservation;
    root.querySelector('[data-back]').onclick = () => {
        if (document.referrer && new URL(document.referrer).origin === location.origin) history.back();
        else location.assign('portal.html');
    };
    root.querySelector('[data-report-problem]').onclick = () =>
        document.querySelector('idsk-footer').feedback.showReport();
}
