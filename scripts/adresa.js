wjReady.then(() => {
    const root = document.querySelector('#example-body');
    previewForm(
        root,
        data => {
            const town = { brod: 'Lipový Brod', luka: 'Dolná Lúka', haj: 'Zelený Háj' }[data.get('town')];
            const number = [data.get('number'), data.get('house')].filter(Boolean).join('/');
            const street = data.get('withoutStreet') === 'yes' ? town : data.get('street');
            return `${street} ${number}, ${data.get('postcode')} ${town}, ${data.get('country')}`;
        },
        function streetOptions(form) {
            const toggle = form.querySelector('wje-checkbox');
            const street = form.querySelector('[name="street"]');
            const house = form.querySelector('[name="house"]');
            const number = form.querySelector('[name="number"]');
            function change(withoutStreet) {
                for (const field of [street, house]) {
                    field.hidden = withoutStreet;
                    field.disabled = withoutStreet;
                }
                number.toggleAttribute('required', withoutStreet);
                form.querySelector('[for="building-number"] small').hidden = withoutStreet;
                form.querySelector('[for="building-number"] .pattern-required').hidden = !withoutStreet;
            }
            toggle.addEventListener('wje-toggle:change', () => change(toggle.checked));
            form.addEventListener('reset', () => change(false));
        }
    );
});
