import fs from 'fs';

const readStream = fs.createReadStream('video-percobaan.mp4');
const writeStream = fs.createWriteStream('video-percobaan-copy.mp4');

readStream.pipe(writeStream);

writeStream.on('finish', ()=>{
    console.log('Berhasil menyalin file video-percobaan.mp4');
})

readStream.on('error', (err)=>{
    console.error('Gagal menyalin file video-percobaan.mp4', err.message);
})

writeStream.on('error', (err)=>{
    console.error('Gagal menyalin file video-percobaan.mp4', err.message);
})