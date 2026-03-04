const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Endpoint untuk menerima payload
app.post('/payload', (req, res) => {
    console.log('📦 Payload diterima:', req.body);
    res.json({
        status: 'success',
        message: 'Payload received',
        data: req.body,
        timestamp: new Date().toISOString()
    });
});

// Endpoint untuk testing GET
app.get('/', (req, res) => {
    res.send(`
        <h1>🚀 Payload Server Aktif!</h1>
        <p>Gunakan endpoint: <code>POST /payload</code></p>
        <p>Contoh: https://${req.headers.host}/payload</p>
    `);
});

// Health check (penting untuk Render)
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

app.listen(PORT, () => {
    console.log(`✅ Server berjalan di port ${PORT}`);
});
