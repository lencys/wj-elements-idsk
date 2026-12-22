wjReady.then(() => {
    const reportForm = document.querySelector('#report');
    const errors = reportForm.querySelector('idsk-error-summary');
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
        attachment.disabled = false;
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
        attachment.disabled = true;
        details.hidden = false;
        details.querySelector('span').textContent = file.name + ' (' + Math.ceil(file.size / 1024) + ' kB)';
        remove.focus();
    });

    reportForm.addEventListener('reset', () => {
        clearAttachment();
        errors.hidden = true;
    });
    reportForm.addEventListener('submit', async event => {
        event.preventDefault();
        const invalid = fields.filter(field => !field.checkValidity() || !field.value?.trim());
        errors.show(
            invalid.map(field => [
                field,
                field.getAttribute('message-valuemissing') || field.validationMessage
            ])
        );
        if (invalid.length) return;
        const field = name => reportForm.querySelector('[name="' + name + '"]');
        const reports = readDemo('reports') || [];
        reports.unshift({
            date: Date.now(),
            title: field('title').value.trim(),
            category: field('category').querySelector('wje-radio[checked]').textContent,
            location: field('location').value.trim(),
            description: field('description').value.trim(),
            file
        });
        if (await saveDemo('reports', reports, reportForm)) {
            location.assign('podnety.html?added=1');
        }
    });
});
