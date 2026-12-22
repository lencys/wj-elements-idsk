function setupPhotos(root, state = {}) {
    const upload = root.querySelector('wje-file-upload');
    const files = root.querySelector('.attachments');
    const error = root.querySelector('.upload-error');
    const simple = root.querySelector('wje-checkbox');
    const single = upload.maxFiles === 1;
    if (simple) {
        simple.addEventListener('wje-toggle:change', () => upload.classList.toggle('simple', simple.checked));
    }
    function showError(text) {
        error.querySelector('span').textContent = text;
        error.hidden = false;
    }
    function updatePicker() {
        files.parentElement.hidden = !files.childElementCount;
        upload.disabled = files.childElementCount >= upload.maxFiles;
        if (simple) simple.hidden = upload.disabled;
    }
    function showFile(file) {
        if (single) state.file = file;
        const entry = root.querySelector('template').content.firstElementChild.cloneNode(true);
        const progress = entry.querySelector('wje-progress-bar');
        const image = entry.querySelector('.photo-preview');
        const remove = entry.querySelector('wje-button');
        // Connect wje-img only once the preview has a source.
        const photo = image.querySelector('wje-img');
        photo.remove();
        remove.setAttribute('label', 'Odstrániť prílohu ' + file.name);
        entry.querySelector('span').textContent = file.name + ' (' + Math.ceil(file.size / 1024) + ' kB)';
        files.append(entry);
        updatePicker();

        const reader = new FileReader();
        function clearFile() {
            reader.abort();
            upload.removeFile(file);
            if (single) delete state.file;
            const next = entry.nextElementSibling || entry.previousElementSibling;
            entry.remove();
            updatePicker();
            (next?.querySelector('wje-button') || upload).focus();
        }
        remove.onclick = clearFile;
        reader.onprogress = event => {
            if (event.lengthComputable) progress.progress = Math.round((event.loaded / event.total) * 100);
        };
        reader.onload = () => {
            photo.setAttribute('alt', 'Náhľad fotografie ' + file.name);
            photo.setAttribute('src', reader.result);
            image.append(photo);
            image.hidden = false;
            entry.querySelector('wje-icon').hidden = false;
            progress.hidden = true;
        };
        reader.onerror = () => {
            clearFile();
            showError('Súbor sa nepodarilo prečítať. Vyberte inú fotografiu.');
        };
        reader.readAsDataURL(file);
    }
    if (single && state.file) showFile(state.file);
    upload.addEventListener('wje-file-upload:files-added', event => {
        const errors = [];
        error.hidden = true;
        for (const file of Array.from(event.detail)) {
            try {
                upload.assertFilesValid(file);
            } catch (reason) {
                upload.removeFile(file);
                errors.push(file.name + ' – ' + upload.getErrorMessage(reason));
                continue;
            }
            showFile(file);
        }
        if (errors.length) showError(errors.join(' '));
        if (upload.disabled) files.querySelector('wje-button').focus();
    });
}
