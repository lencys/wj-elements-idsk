// Same-tab navigation only. No form data in URLs or on a server.
function readDemo(name) {
    try {
        return JSON.parse(sessionStorage.getItem('lipovy-brod:' + name), (key, value) => {
            if (key !== 'file' || !value) return value;
            const bytes = Uint8Array.from(atob(value.data), c => c.charCodeAt(0));
            return new File([bytes], value.name, { type: value.type });
        });
    } catch {
        return null;
    }
}

async function saveDemo(name, data, root) {
    const error = root.querySelector('[data-storage-error]');
    if (error) error.hidden = true;
    try {
        const rows = Array.isArray(data) ? data : [data];
        const saved = await Promise.all(
            rows.map(async row => {
                if (!row.file) return row;
                const file = row.file;
                const bytes = new Uint8Array(await file.arrayBuffer());
                const data = bytes.toBase64
                    ? bytes.toBase64()
                    : btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''));
                return { ...row, file: { name: file.name, type: file.type, data } };
            })
        );
        sessionStorage.setItem('lipovy-brod:' + name, JSON.stringify(Array.isArray(data) ? saved : saved[0]));
        return true;
    } catch {
        if (error) {
            error.hidden = false;
            error.focus();
        }
        return false;
    }
}
