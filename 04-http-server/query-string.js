import http from 'http';

const server = http.createServer((req, res) => {

    const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);

    const pathName = parsedUrl.pathname; // /users
    const query = Object.fromEntries(parsedUrl.searchParams); // {kategori: 'elektronik', harga_max: '15000000'}

    res.setHeader('Content-Type', 'application/json');

    if(pathName === '/cari' && req.method === 'GET') {
        const {kategori, harga_max} = query;

        if (!kategori) {
            res.writeHead(400);
            return res.end(JSON.stringify({error: 'Parameter kategori harus diisi'}));
        }

        const results = [
            {nama: 'Laptop ASUS', harga: 15000000},
            {nama: 'HandPhone', harga: 4000000},
        ].filter(item => {

        if(harga_max && item.harga > parseInt(harga_max)) { 
            return false;
        }
        
        return item.nama.toLowerCase().includes(kategori.toLowerCase()) ||
        kategori === 'semua';
    })

    res.writeHead(200);
    res.end(JSON.stringify({
        query_diterima: query,
        jumlah_hasil: results.length,
        data: results
    }, null, 2));

    }

    else if (pathName === '/'){
        res.writeHead(200);
        res.end(JSON.stringify({message: 
            'Coba akses /cari?kategori=elektronik&harga_max=15000000'
        }));
    }

    else {
        res.writeHead(404);
        res.end(JSON.stringify({error: 'Halaman tidak ditemukan'}));
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Contoh URL: \n http://localhost:${PORT}/cari?kategori=elektronik&harga_max=15000000`);
})