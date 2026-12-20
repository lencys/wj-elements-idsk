// A fresh form belongs to one draft. Changing pages or themes keeps it intact.
function newReport() {
    const container = document.querySelector('#report-container');
    container.replaceChildren(document.querySelector('#new-report').content.cloneNode(true));
    const form = container.querySelector('form');
    const errors = form.querySelector('.errors');
    const fields = [...form.querySelectorAll('[required]')];
    const attachment = form.querySelector('#attachment');
    const fileError = form.querySelector('#file-error');
    const details = form.querySelector('.attachment-info');
    const remove = details.querySelector('wje-button');
    let file = null;

    // The local picker and the selected file are mutually exclusive.
    function showPicker() {
        file = null;
        details.hidden = true;
        details.querySelector('span').textContent = '';
        attachment.replaceChildren(form.querySelector('#picker').content.cloneNode(true));
    }
    showPicker();
    remove.addEventListener('click', showPicker);
    attachment.addEventListener('wje-file-upload:files-added', event => {
        const [candidate] = event.detail;
        if (!candidate) return;
        try {
            event.target.assertFilesValid(candidate);
        } catch (error) {
            fileError.textContent = event.target.getErrorMessage(error);
            fileError.hidden = false;
            showPicker();
            return;
        }
        fileError.hidden = true;
        file = candidate;
        attachment.replaceChildren();
        details.hidden = false;
        details.querySelector('span').textContent = file.name + ' (' + Math.ceil(file.size / 1024) + ' kB)';
        remove.focus();
    });

    form.addEventListener('submit', event => {
        event.preventDefault();
        const invalid = fields.filter(field => !field.checkValidity() || !field.value?.trim());
        errors.hidden = invalid.length === 0;
        if (invalid.length) {
            errors.textContent = 'Skontrolujte povinné polia. ' + invalid.map(field =>
                field.validationMessage || field.getAttribute('message-valuemissing')).join(' ');
            errors.focus();
            return;
        }
        const field = name => form.querySelector('[name="' + name + '"]');
        window.addReport({
            title: field('title').value.trim(),
            category: field('category').querySelector('wje-radio[checked]').textContent,
            location: field('location').value.trim(),
            description: field('description').value.trim(),
            file
        });
        window.location.hash = '#podnety';
        newReport();
    });
}
newReport();
