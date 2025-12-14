document.getElementById('generateBtn').addEventListener('click', function() {
    const petName = document.getElementById('petName').value;
    const ownerContact = document.getElementById('ownerContact').value;

    if (petName && ownerContact) {
        const url = `pet-info.html?petName=${encodeURIComponent(petName)}&ownerContact=${encodeURIComponent(ownerContact)}`;

        // Clear previous QR code
        document.getElementById('qrcode').innerHTML = '';

        // Generate new QR code
        new QRCode(document.getElementById('qrcode'), {
            text: window.location.href.replace('index.html', '') + url,
            width: 128,
            height: 128,
        });
    } else {
        alert('Please enter all the information.');
    }
});
