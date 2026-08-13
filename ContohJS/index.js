const http = require('http');

const server = http.createServer((req, res) => {
    // Set header
    res.writeHead(200, { 'Content-Type': 'text/plain' });

    // Cek URL
    if (req.url === '/') {
        res.end('Halo dari Node.js!');
    } else if (req.url === '/about') {
        res.end('Ini halaman tentang.');
    } else {
        res.end('Halaman tidak ditemukan');
    }
});

server.listen(5050, () => {
    console.log('Server berjalan di http://localhost:5050');
});
