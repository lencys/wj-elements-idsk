wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const sections = root.querySelectorAll('section');
    const [previous, next, send] = root.querySelectorAll('wje-button');
    const status = root.querySelector('[role="status"]');
    const answers = root.querySelectorAll('wje-radio-group');
    const values = root.querySelectorAll('dd');
    let current = 0;
    function show(index) {
        current = index;
        sections.forEach((section, i) => (section.hidden = i !== index));
        next.hidden = index === sections.length - 1;
        send.hidden = !next.hidden;
        status.hidden = true;
        answers.forEach((field, i) => (values[i].textContent = field.value));
        sections[index].querySelector('h2').focus();
    }
    previous.addEventListener('click', () => {
        if (current) show(current - 1);
        else location.assign('obal.html');
    });
    next.addEventListener('click', () => show(current + 1));
    send.addEventListener('click', () => {
        status.textContent =
            'Výber v ukážke je potvrdený. ' + answers[0].value + ', ' + answers[1].value + '.';
        status.hidden = false;
    });
});
