wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const preview = !visit.person;
    root.querySelector('[data-preview]').hidden = !preview;
    const details = {
        desk: desks[visit.desk] || desks.registry,
        time: timeSlots[visit.time] || timeSlots.morning,
        person: visit.person || 'Jana Lipová',
        note: visit.note || 'Bez poznámky',
        access: visit.access ? 'Áno' : 'Nie',
        guest: visit.companion ? visit.guest || 'Chýba meno sprievodu' : 'Bez sprievodu'
    };
    for (const row of root.querySelectorAll('[data-value]')) row.textContent = details[row.dataset.value];
    if (visit.file || preview) {
        const download = root.querySelector('[data-photo] a');
        root.querySelector('[data-photo] > span').hidden = true;
        download.hidden = false;
        if (visit.file) {
            download.href = URL.createObjectURL(visit.file);
            download.download = visit.file.name;
            download.querySelector('span').textContent = visit.file.name;
        }
    }
    root.querySelector('[data-save]').onclick = async () => {
        if (preview) Object.assign(visit, { desk: 'registry', time: 'morning', person: details.person });
        if (!(await saveDemo('visit', visit, root))) return;
        const status = root.querySelector('[role="status"]');
        status.hidden = false;
        status.textContent = 'Rezerváciu máte uloženú až do zatvorenia karty.';
    };
    root.querySelector('[data-cancel]').onclick = startAgain;
    root.querySelector('form').onsubmit = event => {
        event.preventDefault();
        const error = root.querySelector('.errors');
        if (visit.companion && !visit.guest) {
            error.hidden = false;
            error.textContent = 'Vráťte sa na krok Sprievod a doplňte meno.';
            error.focus();
            return;
        }
        location.assign('odoslane.html');
    };
});
