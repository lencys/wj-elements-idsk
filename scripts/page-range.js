function setupPageRange(pager) {
    const narrow = matchMedia('(max-width: 760px)');

    function updatePageRange() {
        pager.siblingCount = narrow.matches ? 1 : 2;
    }

    narrow.addEventListener('change', updatePageRange);
    updatePageRange();
}
