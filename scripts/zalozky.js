wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const group = root.querySelector('wje-tab-group');
    const tabs = [...group.querySelectorAll('wje-tab')];
    // The page route already occupies the URL fragment.
    tabs.forEach(tab => {
        tab.addEventListener('click', event => event.preventDefault());
        tab.addEventListener('keydown', event => {
            if (tab.hasAttribute('disabled')) return;
            const visible = tabs.filter(item => item.slot === tab.slot && !item.hasAttribute('disabled'));
            const index = visible.indexOf(tab);
            const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: visible.length - 1 };
            if (event.key === ' ') {
                event.preventDefault();
                tab.click();
            }
            if (!Object.hasOwn(keys, event.key)) return;
            event.preventDefault();
            const next = visible[(keys[event.key] + visible.length) % visible.length];
            group.setActiveTab(next.panel);
            next.tabIndex = -1;
            next.focus();
        });
    });
});
