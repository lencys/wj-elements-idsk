const visit = readDemo('visit') || {};
const timeSlots = { morning: 'Pondelok o 9.00', afternoon: 'Streda o 16.30' };
const desks = { registry: 'Matrika', taxes: 'Miestne dane', parking: 'Parkovanie' };
function startAgain() {
    try { sessionStorage.removeItem('lipovy-brod:visit'); } catch { /* Storage is disabled. */ }
    location.assign('rezervacia.html');
}
