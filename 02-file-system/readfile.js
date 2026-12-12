// sinkron

// import fs from 'fs';

// try {
//     const data = fs.readFileSync('catatan.txt', 'utf-8');
//     console.log('Isi file:', data);
// } catch (err) {
//     console.log('Terjadi kesalahan saat membaca file:', err.message);
// }

// asinkron

// import fs from 'fs';

// fs.readFile('catatan.txt', 'utf-8', (err, data) => {
//     if (err) {
//         console.log('Terjadi kesalahan saat membaca file:', err.message);
//         return;
//     }
//     console.log('Isi file:', data);
// });

// promise based

import fs from 'fs/promises';

async function bacaFile() {
    try {
        const data = await fs.readFile('catatan.txt', 'utf-8');
        console.log('Isi file:', data);
    } catch (err) {
        console.log('Gagal membaca file:', err.message);
    }
}

bacaFile();