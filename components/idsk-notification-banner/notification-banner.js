class IdskNotificationBanner extends HTMLElement {
    static observedAttributes = ['type'];

    constructor() {
        super();
        attachIdskShadow(
            this,
            `
            <wje-toast open duration="0" headline="">
                <div class="banner">
                    <wje-icon name="info-circle" filled aria-hidden="true"></wje-icon>
                    <div class="content"><slot></slot></div>
                </div>
            </wje-toast>`
        );
    }

    attributeChangedCallback(name, previous, type) {
        const icons = { error: 'alert-triangle', warning: 'alert-octagon', success: 'circle-check' };
        this.shadowRoot.querySelector('wje-icon').setAttribute('name', icons[type] || 'info-circle');
    }
}

customElements.define('idsk-notification-banner', IdskNotificationBanner);
