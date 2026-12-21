class IdskNotificationBanner extends HTMLElement {
    connectedCallback() {
        if (this.firstElementChild?.matches('wje-toast')) return;

        const icons = { error: 'alert-triangle', warning: 'alert-octagon', success: 'circle-check' };
        const icon = icons[this.getAttribute('type')] || 'info-circle';
        const content = document.createElement('div');
        content.append(...this.childNodes);

        // Keep the toast inline and the original heading, links and lists in its default slot.
        this.innerHTML = `
            <wje-toast open duration="0" headline="">
                <div><wje-icon name="${icon}" filled aria-hidden="true"></wje-icon></div>
            </wje-toast>`;
        this.querySelector('div').append(content);
    }
}

customElements.define('idsk-notification-banner', IdskNotificationBanner);
