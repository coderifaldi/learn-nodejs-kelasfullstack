import fs from 'fs';
import logger from './logging.js';

const pesanBaru = 'Transaksi berhasil terkirim Rp.50.000 pada tanggal ' + new Date() + '\n';

fs.appendFile('Riwayat.txt', pesanBaru, 'utf8', (err) => {
    if (err) {
        console.error('Transaksi gagal terkirim', err.message);
    }

    console.log('Transaksi berhasil terkirim');
})

logger.info('Ini akan membuat file untuk menyimpan transaksi', { message: 'dalam bentuk txt' });
logger.info('Transaksi berhasil terkirim', { message: 'dalam bentuk txt' });