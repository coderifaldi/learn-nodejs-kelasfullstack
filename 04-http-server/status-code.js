import http from 'http';

const server = http.createServer((req, res) => {
    const {url, method} = req;

    if(url === '/' && method === 'GET'){
        res.writeHead(200, { 
            'Content-Type': 'application/json' ,
            'Cache-Control': 'Public, max-age=60'
        });
        res.end(JSON.stringify({ message: 'success' }));
    }else if(url === '/created' && method === 'GET'){
        res.writeHead(201, { 
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify({'id': 123, 'message': 'oke'}));
    }
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});