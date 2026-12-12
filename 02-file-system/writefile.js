import fs from 'fs';

const data = JSON.stringify({ pesan: 'Halo ini dari BackEnd', waktu: new Date() });

fs.writeFile('catatan.json', data, 'utf8', (err) => {
    if (err){ 
        console.error('Terjadi kesalahan saat menulis file:', err.message)
        return;
    }
    console.log('Berhasil menulis file catatan.json');
})