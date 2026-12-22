wjReady.then(() => {
    const root = document.querySelector('#example-body');
    root.querySelector('[data-booking]').textContent = [
        desks[visit.desk] || desks.registry,
        timeSlots[visit.time] || timeSlots.morning
    ].join(' · ');
    root.querySelector('[data-restart]').onclick = startAgain;
});
