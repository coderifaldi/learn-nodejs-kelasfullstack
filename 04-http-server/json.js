import http from 'http';

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const responseData = {
        message: 'Halo! ini dari Rifaldi Resi lagi belajar Node.js',
        timestamp: new Date().toISOString(),
        status: 'success',
        fitur: ['query string', 'json response', 'routing']
    };
    
    res.writeHead(200)
    res.end(JSON.stringify(responseData, null, 2));
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})