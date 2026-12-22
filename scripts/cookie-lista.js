wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const idskCookies = readDemo('cookies') || { analytics: false, preferences: false };
    const panel = root.querySelector('wje-sliding-container');
    const inline = root.querySelector('.cookie-card');
    const open = root.querySelector('[data-open]');
    const repeat = root.querySelector('[data-repeat]');
    function render(bar, message = '', action = 'Skryť správu') {
        bar.querySelector('[data-consent]').hidden = !!message;
        bar.querySelector('[data-message]').hidden = !message;
        bar.querySelector('[role="status"]').textContent = message;
        bar.querySelector('[data-message] wje-button').textContent = action;
        if (message) bar.querySelector('h2').focus();
    }
    function showInline(message, action) {
        inline.hidden = false;
        repeat.hidden = !message;
        render(inline, message, action);
        inline.querySelector('h2').focus();
    }
    repeat.onclick = () => showInline();
    root.querySelector('[data-essential]').onclick = () => {
        showInline(
            'Táto stránka používa len nevyhnutné cookies. Zabezpečujú správne fungovanie mestských služieb.',
            'Rozumiem'
        );
    };
    open.onclick = () => {
        render(panel);
        panel.open();
    };
    panel.addEventListener('wje-sliding-container:open', () => panel.querySelector('wje-button').focus());
    panel.addEventListener('wje-sliding-container:afterClose', () => open.focus());
    panel.onkeydown = event => {
        if (event.key === 'Escape') panel.close();
        if (event.key !== 'Tab') return;
        const first = panel.querySelector('wje-button');
        const last = panel.querySelector('[data-message]').hidden
            ? panel.querySelector('[data-consent] .cookie-actions a')
            : panel.querySelector('[data-message] wje-button');
        if (event.target === (event.shiftKey ? first : last)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
        }
    };
    for (const button of root.querySelectorAll('[data-cookies]')) {
        button.onclick = () => {
            const allow = button.dataset.cookies === 'all';
            idskCookies.analytics = allow;
            idskCookies.preferences = allow;
            saveDemo('cookies', idskCookies, root);
            const message =
                (allow ? 'Prijali ste všetky cookies.' : 'Odmietli ste všetky voliteľné cookies.') +
                ' Svoju voľbu môžete kedykoľvek zmeniť.';
            repeat.hidden = false;
            render(panel.contains(button) ? panel : inline, message);
            if (panel.contains(button)) inline.hidden = true;
        };
    }
    for (const button of root.querySelectorAll('[data-close]')) {
        button.onclick = () => {
            if (panel.contains(button)) return panel.close();
            inline.hidden = true;
            repeat.hidden = false;
            repeat.focus();
        };
    }
});
