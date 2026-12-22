wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const notices = [...root.querySelectorAll('.city-announcement')];
    const restore = root.querySelector('[data-restore]');
    for (const notice of notices) {
        notice.querySelector('wje-button').onclick = () => {
            notice.hidden = true;
            restore.hidden = false;
            const next = notices.find(item => !item.hidden);
            (next?.querySelector('wje-button') || restore).focus();
        };
    }
    restore.onclick = () => {
        for (const notice of notices) notice.hidden = false;
        restore.hidden = true;
        notices[0].querySelector('wje-button').focus();
    };
});
