wjReady.then(() => {
    const root = document.querySelector('#example-body');
    const side = root.querySelector('.contents-side');
    const item = side.querySelector('wje-accordion-item');
    const headings = [...root.querySelectorAll('section h2')];
    const links = [...side.querySelectorAll('a')];
    const current = item.querySelector('[slot="headline"] span');
    let last = scrollY;
    function mark(heading) {
        current.textContent = heading.textContent;
        for (const link of links) {
            if (link.hash === '#' + heading.id) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        }
    }
    for (const link of links) {
        link.addEventListener('click', event => {
            event.preventDefault();
            item.collapse();
            const heading = root.querySelector(link.hash);
            mark(heading);
            heading.focus({ preventScroll: true });
            heading.scrollIntoView();
        });
    }
    function update() {
        side.classList.toggle('moving-down', scrollY > last);
        last = scrollY;
        const selected = headings.filter(heading => heading.getBoundingClientRect().top <= 110).at(-1);
        if (!headings.includes(document.activeElement)) mark(selected || headings[0]);
    }
    mark(headings[0]);
    window.addEventListener('scroll', update, { passive: true });
});
