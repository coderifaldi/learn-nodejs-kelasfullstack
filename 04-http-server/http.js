import http from 'http';

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });

    res.end('Halo ini dari Rifaldi Resi lagi belajar Node.js');
})

server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});