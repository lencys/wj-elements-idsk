const idskBase = new URL('.', document.currentScript.src);
function attachIdskShadow(host, markup) {
    const root = host.attachShadow({ mode: 'open' });
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = new URL(host.localName + '/styles.css', idskBase).href;
    root.innerHTML = markup;
    root.prepend(style);
    return root;
}
