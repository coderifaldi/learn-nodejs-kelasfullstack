import http from 'http';

// Data sementara
let users = [
    { id: 1, nama: 'Rifaldi', email: 'rifaldi@example.com' },
    { id: 2, nama: 'Koube', email: 'kobe@example.com' }
]

let nextId = 3

// Fungsi untuk mengirim response JSON
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, { 'Content-type': 'application/json' })
    res.end(JSON.stringify(data, null, 2))
}

// Fungsi untuk membaca request body
function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = ''

        req.setEncoding('utf8');

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                resolve(JSON.parse(body))
            } catch (err) {
                reject(new Error('Invalid JSON format'))
            }
        });

        req.on('error', reject)
    });
}

// Membuat HTTP Server
const server = http.createServer(async (req, res) => {

    // Konfigurasi CORS
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-type')

    if (req.method === 'OPTIONS') {
       return res.end()
    }

    // Parsing URL
    const parsedURL = new URL(req.url, `http://localhost:${PORT}`);
    const path = parsedURL.pathname;
    const method = req.method;

    // GET - Mengambil semua user
    if (path === '/users' && method === 'GET') {
        sendJSON(res, 200, users)
    }

    // GET - Mengambil user berdasarkan ID
    else if (/^\/users\/\d+$/.test(path) && method === 'GET') {

        const id = Number(path.split('/')[2])

        const user = users.find(u => u.id === id)

        if (user) {
            sendJSON(res, 200, user)
        } else {
            sendJSON(res, 404, { error: 'user tidak ditemukan' });
        }
    }

    // POST - Menambahkan user baru
    else if (path === '/users' && method === 'POST') {

        try {
            const data = await parseBody(req)

            if (!data?.nama || !data?.email) {
                return sendJSON(res, 400, { error: 'Nama dan Email wajib diisi' });
            }

            const newUser = { id: nextId++, nama: data.nama, email: data.email }
            users.push(newUser)

            sendJSON(res, 201, newUser)

        } catch {
            sendJSON(res, 400, { error: 'Body harus berupa JSON' });
        }
    }

    // PUT - Memperbarui data user
    else if (/^\/users\/\d+$/.test(path) && method === 'PUT') {
        const id = parseInt(path.split('/')[2]);


        try {
            const data = await parseBody(req)

            const userIndex = users.findIndex(u => u.id === id)

            if (userIndex === -1) {
                return sendJSON(res, 404, { error: ' user tidak ditemukan' })
            }

            if (!data?.nama || !data?.email) {
                return sendJSON(res, 400, { error: 'Nama dan Email wajib diisi' })
            }

            users[userIndex] = { id, nama: data.nama, email: data.email }
            sendJSON(res, 200, users[userIndex])
        }

        catch (err) {
            sendJSON(res, 400, { error: 'Body harus berupa JSON valid' })
        }
    }

    // DELETE - Menghapus user
    else if (/^\/users\/\d+$/.test(path) && method === 'DELETE') {
        const id = parseInt(path.split('/')[2])
        const initialLength = users.length

        users = users.filter(u => u.id !== id)

        if (users.length < initialLength) {
            sendJSON(res, 200, { message: 'User berhasil dihapus' })
        } else {
            sendJSON(res, 404, { error: 'User tidak ditemukan' })
        }
    }

    else {
        sendJSON(res, 404, { error: 'Route tidak ditemukan' });
    }
});

// Menjalankan server
const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});