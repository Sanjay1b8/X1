// Admin Panel JavaScript

// ===========================
// USER MANAGEMENT
// ===========================

function editSubscription(userId, currentTier) {
    document.getElementById('editUserId').value = userId;
    document.getElementById('editTier').value = currentTier;

    // Set default duration based on tier
    if (currentTier === 'starter') {
        document.getElementById('editDuration').value = 5;
    } else if (currentTier === 'premium') {
        document.getElementById('editDuration').value = 30;
    }

    openModal('editSubModal');
}

function deleteUser(userId, username) {
    if (!confirm(`Are you sure you want to delete user "${username}"? This action cannot be undone.`)) {
        return;
    }

    fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert(data.message);
                window.location.reload();
            } else {
                alert(data.message);
            }
        })
        .catch(err => {
            alert('Error deleting user');
            console.error(err);
        });
}

// Edit subscription form submission
document.addEventListener('DOMContentLoaded', () => {
    const editSubForm = document.getElementById('editSubForm');
    if (editSubForm) {
        editSubForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const userId = document.getElementById('editUserId').value;
            const tier = document.getElementById('editTier').value;
            const duration = document.getElementById('editDuration').value;

            try {
                const response = await fetch(`/api/admin/users/${userId}/subscription`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ tier, duration })
                });

                const data = await response.json();

                if (data.success) {
                    alert(data.message);
                    window.location.reload();
                } else {
                    alert(data.message);
                }
            } catch (error) {
                alert('Error updating subscription');
                console.error(error);
            }
        });
    }
});

// ===========================
// ASSET MANAGEMENT
// ===========================

function showCreateAsset() {
    document.getElementById('assetModalTitle').textContent = 'Create Asset';
    document.getElementById('assetForm').reset();
    document.getElementById('assetId').value = '';
    openModal('assetModal');
}

function editAsset(asset) {
    document.getElementById('assetModalTitle').textContent = 'Edit Asset';
    document.getElementById('assetId').value = asset.id;
    document.getElementById('assetTitle').value = asset.title;
    document.getElementById('assetDescription').value = asset.description || '';
    document.getElementById('assetCategory').value = asset.categoryId;
    document.getElementById('assetType').value = asset.type;
    document.getElementById('assetDownloadLink').value = asset.downloadLink;
    document.getElementById('assetThumbnail').value = asset.thumbnailUrl || '';
    document.getElementById('assetTechnicalDetails').value = asset.technicalDetails || '';

    // Parse platforms
    try {
        const platforms = JSON.parse(asset.supportedPlatforms || '[]');
        document.getElementById('assetPlatforms').value = platforms.join(', ');
    } catch (e) {
        document.getElementById('assetPlatforms').value = '';
    }

    openModal('assetModal');
}

function deleteAsset(assetId, assetTitle) {
    if (!confirm(`Are you sure you want to delete "${assetTitle}"? This action cannot be undone.`)) {
        return;
    }

    fetch(`/api/admin/assets/${assetId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert(data.message);
                window.location.reload();
            } else {
                alert(data.message);
            }
        })
        .catch(err => {
            alert('Error deleting asset');
            console.error(err);
        });
}

// Asset form submission
document.addEventListener('DOMContentLoaded', () => {
    const assetForm = document.getElementById('assetForm');
    if (assetForm) {
        assetForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const assetId = document.getElementById('assetId').value;
            const title = document.getElementById('assetTitle').value;
            const description = document.getElementById('assetDescription').value;
            const categoryId = document.getElementById('assetCategory').value;
            const type = document.getElementById('assetType').value;
            const downloadLink = document.getElementById('assetDownloadLink').value;
            const thumbnailUrl = document.getElementById('assetThumbnail').value;
            const technicalDetails = document.getElementById('assetTechnicalDetails').value;

            // Parse platforms from comma-separated string
            const platformsInput = document.getElementById('assetPlatforms').value;
            const supportedPlatforms = platformsInput
                .split(',')
                .map(p => p.trim())
                .filter(p => p.length > 0);

            const payload = {
                title,
                description,
                categoryId,
                type,
                downloadLink,
                thumbnailUrl,
                technicalDetails,
                supportedPlatforms
            };

            try {
                let url, method;
                if (assetId) {
                    // Update existing asset
                    url = `/api/admin/assets/${assetId}`;
                    method = 'PUT';
                } else {
                    // Create new asset
                    url = '/api/admin/assets';
                    method = 'POST';
                }

                const response = await fetch(url, {
                    method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();

                if (data.success) {
                    alert(data.message);
                    window.location.reload();
                } else {
                    alert(data.message);
                }
            } catch (error) {
                alert('Error saving asset');
                console.error(error);
            }
        });
    }
});

// ===========================
// DONATION MANAGEMENT
// ===========================

function approveDonation(donationId, tier) {
    document.getElementById('approveDonationId').value = donationId;
    document.getElementById('approveTier').value = tier;

    // Set default duration
    if (tier === 'starter') {
        document.getElementById('approveDuration').value = 5;
    } else if (tier === 'premium') {
        document.getElementById('approveDuration').value = 30;
    }

    openModal('approveDonationModal');
}

function denyDonation(donationId) {
    if (!confirm('Are you sure you want to deny this donation request?')) {
        return;
    }

    fetch(`/api/admin/donations/${donationId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'denied' })
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert(data.message);
                window.location.reload();
            } else {
                alert(data.message);
            }
        })
        .catch(err => {
            alert('Error denying donation');
            console.error(err);
        });
}

// Approve donation form submission
document.addEventListener('DOMContentLoaded', () => {
    const approveDonationForm = document.getElementById('approveDonationForm');
    if (approveDonationForm) {
        approveDonationForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const donationId = document.getElementById('approveDonationId').value;
            const duration = document.getElementById('approveDuration').value;
            const adminNotes = document.getElementById('approveNotes').value;

            try {
                const response = await fetch(`/api/admin/donations/${donationId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        status: 'approved',
                        duration: parseInt(duration),
                        adminNotes
                    })
                });

                const data = await response.json();

                if (data.success) {
                    alert(data.message);
                    window.location.reload();
                } else {
                    alert(data.message);
                }
            } catch (error) {
                alert('Error approving donation');
                console.error(error);
            }
        });
    }
});

// ===========================
// SETTINGS MANAGEMENT
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    const settingsForm = document.getElementById('settingsForm');
    if (settingsForm) {
        settingsForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(settingsForm);
            const settings = {};

            for (const [key, value] of formData.entries()) {
                // Handle checkboxes
                if (key === 'enableRegistration' || key === 'maintenanceMode') {
                    settings[key] = 'true';
                } else {
                    settings[key] = value;
                }
            }

            // Add unchecked checkboxes as false
            if (!formData.has('enableRegistration')) {
                settings.enableRegistration = 'false';
            }
            if (!formData.has('maintenanceMode')) {
                settings.maintenanceMode = 'false';
            }

            try {
                const response = await fetch('/api/admin/settings', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(settings)
                });

                const data = await response.json();

                const messageDiv = document.getElementById('settingsMessage');
                if (data.success) {
                    messageDiv.innerHTML = '<div class="alert alert-success">' + data.message + '</div>';
                    setTimeout(() => {
                        window.location.reload();
                    }, 1500);
                } else {
                    messageDiv.innerHTML = '<div class="alert alert-error">' + data.message + '</div>';
                }
            } catch (error) {
                document.getElementById('settingsMessage').innerHTML =
                    '<div class="alert alert-error">Error updating settings</div>';
                console.error(error);
            }
        });
    }
});
