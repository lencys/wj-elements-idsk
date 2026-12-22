wjReady.then(() => {
    const root = document.querySelector('#example-body');
    hints(root);
    const street = root.querySelector('[name="street"]');
    preview(root, () => {
        if (street.checkValidity() && street.value.trim()) return street.value.trim() + ', Lipový Brod';
        street.focus();
        return street.value?.length ? 'Uveďte ulicu a číslo domu.' : '';
    });
});
