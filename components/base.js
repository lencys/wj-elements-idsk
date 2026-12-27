const idskBase = new URL('.', document.currentScript.src);

/**
 * Load local CSS without a bundler, including when the page is opened from a ZIP.
 * @param {HTMLElement} host IDSK component that owns the stylesheet.
 * @returns {HTMLLinkElement} Stylesheet for the WJ draw fragment.
 */
function idskStyle(host) {
    let style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = new URL(host.localName + '/styles.css', idskBase).href;
    // Shadow stylesheets do not block paint. Keep this component out of view
    // until its CSS (including @imports) settles, even on a failed request.
    host.dataset.idskCss = 'pending';
    style.onload = style.onerror = () => {
        host.dataset.idskCss = 'ready';
    };
    return style;
}

/** @param {HTMLElement} dropdown Header dropdown with a WJ menu and trigger. */
function setupHeaderDropdown(dropdown) {
    dropdown.addEventListener('wje-dropdown:open', () =>
        dropdown.querySelector('wje-menu-item:not([hidden])').focus()
    );
    dropdown.onkeydown = event => {
        if (event.key !== 'Escape') return;
        dropdown.onClose();
        dropdown.querySelector('[slot="trigger"]').focus();
    };
}
