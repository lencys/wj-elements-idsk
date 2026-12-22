wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const idskCookies = readDemo('cookies') || { analytics: false, preferences: false };
    const choices = root.querySelectorAll('wje-checkbox[name]');
    for (const choice of choices) choice.checked = idskCookies[choice.getAttribute('name')];
    root.querySelector('form').onsubmit = async event => {
        event.preventDefault();
        for (const choice of choices) idskCookies[choice.getAttribute('name')] = choice.checked;
        if (await saveDemo('cookies', idskCookies, root))
            root.querySelector('[role="status"]').textContent = 'Nastavenia sme uložili pre túto ukážku.';
    };
});
