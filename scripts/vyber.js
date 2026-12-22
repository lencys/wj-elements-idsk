wjReady.then(() => {
    const root = document.querySelector('#example-body');
    hints(root);
    const day = root.querySelector('wje-select');
    const hours = { mon: '8.00 – 15.00', tue: '8.00 – 15.00', wed: '8.00 – 17.00', fri: '8.00 – 12.00' };
    const status = root.querySelector('[role="status"]');
    day.addEventListener('wje-select:change', () => {
        status.textContent = hours[day.value[0]] || '';
        status.hidden = !status.textContent;
    });
    preview(root, () => {
        if (hours[day.value[0]]) return hours[day.value[0]];
        day.checkValidity();
        day.focus();
        return '';
    });
});
