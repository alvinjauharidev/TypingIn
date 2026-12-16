document.addEventListener('DOMContentLoaded', () => {
    // Load saved API Key
    chrome.storage.sync.get('geminiApiKey', (data) => {
        if (data.geminiApiKey) {
            document.getElementById('apiKey').value = data.geminiApiKey;
        }
    });

    // Save API Key
    document.getElementById('saveBtn').addEventListener('click', () => {
        const key = document.getElementById('apiKey').value.trim();

        if (!key) {
            showStatus('API Key tidak boleh kosong', 'error');
            return;
        }

        chrome.storage.sync.set({ geminiApiKey: key }, () => {
            showStatus('Berhasil disimpan!', 'success');
        });
    });

    // Toggle Visibility
    const toggleBtn = document.getElementById('toggleVisibility');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const input = document.getElementById('apiKey');
            const iconShow = document.getElementById('icon-show');
            const iconHide = document.getElementById('icon-hide');

            if (input.type === 'password') {
                input.type = 'text';
                iconShow.classList.add('hidden');
                iconHide.classList.remove('hidden');
            } else {
                input.type = 'password';
                iconHide.classList.add('hidden');
                iconShow.classList.remove('hidden');
            }
        });
    }
});

function showStatus(message, type) {
    const status = document.getElementById('status');
    status.textContent = message;
    status.className = `status show ${type}`;

    setTimeout(() => {
        status.className = 'status';
    }, 3000);
}
