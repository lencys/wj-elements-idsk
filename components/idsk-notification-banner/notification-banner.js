wjElements.then(({ WJElement }) => {
    /**
     * @summary Persistent inline notification using a WJ toast.
     * @attribute {string} type - info, success, warning or error.
     * @slot - Heading, description and optional links or list.
     * @augments WJElement
     * @tag idsk-notification-banner
     */
    class IdskNotificationBanner extends WJElement {
        className = 'IdskNotificationBanner';

        /** @returns {string[]} Attributes that update the rendered component. */
        static get observedAttributes() {
            return ['type'];
        }

        /** Let WJElement create the open shadow root. */
        setupAttributes() {
            this.isShadowRoot = 'open';
        }

        /** Compose a persistent WJ toast around the page's heading, text and optional links.
         * @returns {DocumentFragment}
         */
        draw() {
            let fragment = new DocumentFragment();
            let toast = document.createElement('wje-toast');
            toast.setAttribute('open', '');
            toast.setAttribute('duration', '0');
            toast.setAttribute('headline', '');

            let banner = document.createElement('div');
            banner.classList.add('banner');
            let icon = document.createElement('wje-icon');
            icon.setAttribute('filled', '');
            icon.setAttribute('aria-hidden', 'true');
            let content = document.createElement('div');
            content.classList.add('content');
            content.append(document.createElement('slot'));
            banner.append(icon, content);
            toast.append(banner);
            fragment.append(idskStyle(this), toast);

            this.icon = icon;
            this.updateIcon();
            return fragment;
        }

        /** Keep the existing toast and its slotted content when the status changes. */
        attributeChangedCallback() {
            if (this.icon) this.updateIcon();
        }

        /** Use the informational icon for an absent or unknown status. */
        updateIcon() {
            const icons = { error: 'alert-triangle', warning: 'alert-octagon', success: 'circle-check' };
            const type = this.getAttribute('type');
            this.icon.setAttribute('name', Object.hasOwn(icons, type) ? icons[type] : 'info-circle');
        }
    }

    WJElement.define('idsk-notification-banner', IdskNotificationBanner);
});
