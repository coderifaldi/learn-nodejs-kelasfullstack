import fs from 'fs';

fs.unlink('catatan.txt', (err) => {
    if(err){
        console.error('Gagal menghapus file', err.message)
        return;
    }

    console.log('Berhasil menghapus file catatan.txt');
})