wjReady.then(() => {
    const narrowPages = matchMedia('(max-width: 760px)');

    function updatePageRange() {
        for (const pager of document.querySelectorAll('wje-pagination')) {
            pager.siblingCount = narrowPages.matches ? 1 : 2;
        }
    }
    narrowPages.addEventListener('change', updatePageRange);

    updatePageRange();
});
