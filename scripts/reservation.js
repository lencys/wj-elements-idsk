function getReservation() {
    return {
        visit: readDemo('visit') || {},
        timeSlots: { morning: 'Pondelok o 9.00', afternoon: 'Streda o 16.30' },
        desks: { registry: 'Matrika', taxes: 'Miestne dane', parking: 'Parkovanie' }
    };
}

function restartReservation() {
    try {
        sessionStorage.removeItem('lipovy-brod:visit');
    } catch {
        // Restart works even if the browser blocks storage.
    }
    location.assign('rezervacia.html');
}
