wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const directions = {
        walk: 'Bezbariérový vstup nájdete z parku.',
        bike: 'Stojany na bicykle sú pri hlavnom vchode.',
        car: 'Krátkodobé parkovanie je za budovou úradu.'
    };
    const travel = root.querySelector('[name="travel"]');
    preview(root, () => directions[travel.value] || 'Vyberte spôsob dopravy.');
});
