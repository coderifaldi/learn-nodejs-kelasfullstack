import http from 'http';
import url from 'url';

const server =  http.createServer((req, res) => {
    const parsedUrl = new URL(req.url,  `http://localhost:${PORT}`);
    const path = parsedUrl.pathname; // /users
    
    const method = req.method; // GET, POST, PUT, DELETE

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');

    if(path === '/' && method === 'GET'){
        res.writeHead(200);
        res.end(JSON.stringify({ message: 'Halo ini dari server js' }));
    } else if(path === '/users' && method === 'GET'){
        res.writeHead(200);
        res.end(JSON.stringify({ users: ['Rifaldi', 'Resi', 'Belajar', 'Node.js'] }));
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Halaman tidak ditemukan' }));
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});