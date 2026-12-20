const reportForm = document.querySelector('#report');
const errors = reportForm.querySelector('.errors');
const fields = [...reportForm.querySelectorAll('[required]')];
const attachment = reportForm.querySelector('wje-file-upload');
const fileError = reportForm.querySelector('#file-error');
const details = reportForm.querySelector('.attachment-info');
const remove = details.querySelector('wje-button');
let file = null;

function clearAttachment() {
    if (file) attachment.removeFile(file);
    file = null;
    details.hidden = true;
    details.querySelector('span').textContent = '';
    attachment.hidden = false;
    fileError.hidden = true;
}

remove.addEventListener('click', () => {
    clearAttachment();
    attachment.focus();
});
attachment.addEventListener('wje-file-upload:files-added', event => {
    const [candidate] = event.detail;
    if (!candidate) return;
    try {
        attachment.assertFilesValid(candidate);
    } catch (error) {
        attachment.removeFile(candidate);
        fileError.textContent = attachment.getErrorMessage(error);
        fileError.hidden = false;
        return;
    }
    fileError.hidden = true;
    file = candidate;
    attachment.hidden = true;
    details.hidden = false;
    details.querySelector('span').textContent = file.name + ' (' + Math.ceil(file.size / 1024) + ' kB)';
    remove.focus();
});

reportForm.addEventListener('reset', () => {
    clearAttachment();
    errors.hidden = true;
});
reportForm.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = fields.filter(field => !field.checkValidity() || !field.value?.trim());
    errors.hidden = invalid.length === 0;
    if (invalid.length) {
        errors.textContent = 'Skontrolujte povinné polia. ' + invalid.map(field =>
            field.validationMessage || field.getAttribute('message-valuemissing')).join(' ');
        errors.focus();
        return;
    }
    const field = name => reportForm.querySelector('[name="' + name + '"]');
    window.addReport({
        title: field('title').value.trim(),
        category: field('category').querySelector('wje-radio[checked]').textContent,
        location: field('location').value.trim(),
        description: field('description').value.trim(),
        file
    });
    window.location.hash = '#podnety';
    reportForm.reset();
});
