wjReady.then(() => {
    const root = document.querySelector('#example-body');
    root.querySelector('[data-main]').onclick = () => document.querySelector('idsk-header').showNavigation();
    const profile = root.querySelector('[data-profile]');
    const account = root.querySelector('[data-account]');
    profile.onclick = () => document.querySelector('idsk-header').openMenu(profile, true);
    account.addEventListener('wje-toggle:change', () => {
        for (const action of root.querySelectorAll('[data-user]')) {
            if (action.getAttribute('aria-expanded') === 'true') action.click();
            action.hidden = !account.checked;
        }
    });
    const input = root.querySelector('wje-input');
    let active;
    for (const button of root.querySelectorAll('.service-tools wje-button[aria-controls]')) {
        const target = root.querySelector('#' + button.getAttribute('aria-controls'));
        button.onclick = () => {
            if (!button.hasAttribute('data-menu')) {
                if (active && active !== button) active.click();
                active = target.hidden ? button : null;
            }
            const badge = button.querySelector('wje-badge');
            if (badge) badge.hidden = true;
            target.hidden = !target.hidden;
            button.setAttribute('aria-expanded', String(!target.hidden));
            if (!target.hidden && target.contains(input)) input.focus();
        };
        target.onkeydown = event => {
            if (event.key === 'Escape' && active === button) {
                button.click();
                button.focus();
            }
        };
    }
    const query = root.querySelector('#service-query');
    const links = [...query.querySelectorAll('a')];
    input.addEventListener('wje-input:input', () => {
        for (const link of links)
            link.hidden = !normalizeSearch(link.textContent).includes(normalizeSearch(input.value.trim()));
        query.querySelector('[role="status"]').hidden = links.some(link => !link.hidden);
    });
});
