import http from 'http';

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Content-Type', 'application/json');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        return res.end();
    }

    if (req.url === '/submit' && req.method === 'POST') {
        let body = '';

        req.setEncoding('utf8');

        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const data = JSON.parse(body);

                if (!data.nama || !data.email) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({ error: 'Nama dan email harus diisi' }));
                }

                console.log('Data diterima:', data);

                res.writeHead(200);
                res.end(JSON.stringify({
                    message: 'Data berhasil diterima',
                    data: data
                }, null, 2));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ error: 'Data tidak valid' }));
            }
        });
    }
    else if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200);
        res.end(JSON.stringify({ message: 'Data siap diterima' }));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: '404 Not Found' }));
    }
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});