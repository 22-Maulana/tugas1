document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const generateBtn = document.getElementById('generate-btn');
    const printBtn = document.getElementById('print-btn'); // Tombol print
    const qrCodeResult = document.getElementById('qr-code-result');
    const printArea = document.getElementById('print-area'); // Area untuk print

    const generateQRCode = () => {
        const text = textInput.value.trim();

        if (text === '') {
            alert('Harap masukkan teks atau URL terlebih dahulu!');
            textInput.focus();
            return;
        }

        // Kosongkan kontainer hasil sebelumnya
        qrCodeResult.innerHTML = '';
        printArea.innerHTML = '';

        // Buat QR Code utama yang tampil di layar
        new QRCode(qrCodeResult, {
            text: text,
            width: 256,
            height: 256,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });

        // Tampilkan tombol print
        printBtn.classList.remove('hidden');

        // Tunggu sesaat agar gambar QR Code selesai di-render
        setTimeout(() => {
            // Ambil data gambar dari QR Code yang sudah dibuat
            const qrImgSrc = qrCodeResult.querySelector('img').src;
            
            // Duplikasi gambar ke dalam area print (misal 60 kali untuk mengisi A4)
            for (let i = 0; i < 60; i++) {
                const img = document.createElement('img');
                img.src = qrImgSrc;
                printArea.appendChild(img);
            }
        }, 100); // Penundaan 100ms
    };

    // Event listener untuk tombol Generate
    generateBtn.addEventListener('click', generateQRCode);

    // Event listener untuk tombol Print
    printBtn.addEventListener('click', () => {
        window.print(); // Memanggil fungsi print bawaan browser
    });

    // Event listener untuk menekan "Enter"
    textInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            generateQRCode();
        }
    });
});