wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const field = root.querySelector('wje-input');
    field.hidden = field.disabled = !visit.companion;
    root.querySelector('idsk-notification-banner').hidden = !!visit.companion;
    const guest = visit.companion ? field : null;
    if (guest && visit.guest) guest.value = visit.guest;
    root.querySelector('form').onsubmit = async event => {
        event.preventDefault();
        if (guest) {
            if (!guest.checkValidity() || !guest.value.trim()) {
                root.querySelector('[role="alert"]').hidden = false;
                guest.focus();
                return;
            }
            visit.guest = guest.value.trim();
        }
        if (await saveDemo('visit', visit, root)) location.assign('kontrola.html');
    };
});
