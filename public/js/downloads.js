// Download functionality with tracking

document.addEventListener('DOMContentLoaded', () => {
    const downloadBtns = document.querySelectorAll('.btn-download');

    downloadBtns.forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();

            const assetId = btn.dataset.assetId;
            if (!assetId) {
                alert('Invalid asset ID');
                return;
            }

            // Disable button
            btn.disabled = true;
            btn.textContent = 'Processing...';

            try {
                const response = await fetch(`/api/download/${assetId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });

                const data = await response.json();

                if (data.success) {
                    // Open download link in new tab
                    window.open(data.downloadLink, '_blank');

                    // Show success message
                    alert(data.message);

                    // Reload page to update download count
                    setTimeout(() => {
                        window.location.reload();
                    }, 1000);

                } else {
                    alert(data.message);

                    // If redirect URL provided, go there
                    if (data.redirect) {
                        setTimeout(() => {
                            window.location.href = data.redirect;
                        }, 1500);
                    } else {
                        // Re-enable button
                        btn.disabled = false;
                        btn.textContent = 'Download';
                    }
                }

            } catch (error) {
                console.error('Download error:', error);
                alert('Error processing download. Please try again.');
                btn.disabled = false;
                btn.textContent = 'Download';
            }
        });
    });
});
