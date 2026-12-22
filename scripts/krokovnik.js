wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const steps = root.querySelector('idsk-stepper');
    const heading = root.querySelector('h2');
    const fields = [...root.querySelectorAll('wje-input')];
    const summary = root.querySelector('dl');
    const prev = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');
    const links = [...steps.querySelectorAll('a')];
    let current = 0;

    function show(index, first = false) {
        current = index;
        steps.completed = fields.map(field => !!field.value.trim());
        steps.setAttribute('current', index + 1);
        if (!first) steps.removeAttribute('expanded');
        heading.textContent = links[index].textContent;
        fields.forEach((field, i) => (field.hidden = i !== index));
        prev.hidden = index === 0;
        next.hidden = index === fields.length;
        summary.hidden = !next.hidden;
        if (!summary.hidden) {
            summary.querySelectorAll('dd').forEach((value, i) => {
                value.textContent = fields[i].value.trim() || 'Neuvedené';
            });
        }
        if (!first) heading.focus();
    }
    steps.addEventListener('click', event => {
        const link = event.target.closest('a');
        if (!link) return;
        event.preventDefault();
        show(links.indexOf(link));
    });
    next.addEventListener('click', () => show(current + 1));
    prev.addEventListener('click', () => show(current - 1));
    show(0, true);
});
