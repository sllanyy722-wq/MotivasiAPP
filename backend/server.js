const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Koneksi ke MySQL 
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Biarkan kosong jika XAMPP default
    database: 'database_sederhana'
});

db.connect((err) => {
    if (err) {
        console.error('Koneksi Database Gagal:', err);
    } else {
        console.log('Terhubung ke Database MySQL');
    }
});

// Endpoint LOGIN
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    console.log('Login attempt:', req.body);
    const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';

    db.query(sql, [email, password], (err, results) => {
        if (err) {
            console.error('DB error on /login:', err);
            return res.status(500).json({ success: false, message: 'Server Error' });
        }
        console.log('DB results:', results.length);
        if (results.length > 0) {
            res.json({ success: true, message: 'Login Berhasil!' });
        } else {
            res.status(401).json({ success: false, message: 'Email atau Password Salah!' });
        }
    });
});

// Read port from environment so we can run on port 80 when required
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const HOST = '0.0.0.0';

if (PORT < 1024) {
    console.warn('Warning: listening on a privileged port (<1024). You may need to run Node as Administrator.');
    console.warn('To run on port 80 temporarily (PowerShell): $env:PORT = "80"; node server.js');
}

app.get('/health', (req, res) => {
    res.json({ ok: true, time: new Date().toISOString() });
});

app.listen(PORT, HOST, () => {
    console.log(`Server berjalan pada host=${HOST} port=${PORT}`);
    console.log('Gunakan http://localhost:3000 untuk akses dari mesin yang sama');
});