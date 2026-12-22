wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const topics = [...root.querySelectorAll('wje-checkbox:not([disabled])')];
    preview(
        root,
        () =>
            topics
                .filter(topic => topic.checked)
                .map(topic => topic.textContent)
                .join(' · ') || 'Nevybrali ste žiadnu voliteľnú tému.'
    );
});
