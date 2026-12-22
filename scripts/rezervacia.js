wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const form = root.querySelector('form');
    hints(form);

    setupPhotos(root.querySelector('[data-photo]'), visit);
    const fields = Object.fromEntries(
        [...form.querySelectorAll('[name]:not(wje-icon)')].map(field => [field.getAttribute('name'), field])
    );
    for (const [name, field] of Object.entries(fields)) {
        if (visit[name] == null) continue;
        if (field.matches('wje-checkbox')) field.checked = visit[name];
        else if (name === 'desk') field.selectOption(visit.desk, true);
        else field.value = visit[name];
    }
    form.onsubmit = async event => {
        event.preventDefault();
        const errors = form.querySelector('idsk-error-summary');
        const problems = [];
        if (!fields.time.checkValidity()) problems.push([fields.time, 'Vyberte termín návštevy.']);
        if (!fields.person.checkValidity() || !fields.person.value.trim())
            problems.push([fields.person, 'Zadajte meno a priezvisko.']);
        if (!desks[fields.desk.value?.[0]]) problems.push([fields.desk, 'Vyberte oddelenie.']);
        if (!fields.declaration.checked)
            problems.push([fields.declaration, 'Potvrďte použitie vymyslených údajov.']);
        errors.show(problems);
        if (problems.length) return;
        visit.access = fields.access.checked;
        visit.declaration = fields.declaration.checked;
        visit.desk = fields.desk.value[0];
        visit.time = fields.time.value;
        visit.person = fields.person.value.trim();
        visit.note = fields.note.value.trim();
        visit.companion = fields.companion.checked;
        if (!visit.companion) delete visit.guest;
        if (await saveDemo('visit', visit, root)) location.assign('sprievod.html');
    };
});
