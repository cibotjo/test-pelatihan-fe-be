const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser'); // Tambahan
const authRoutes = require('./routes/authRoutes');
const arrivalRoutes = require('./routes/arrivalRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Perbaiki konfigurasi CORS untuk mendukung credentials
app.use(cors({
    origin: 'http://localhost:5173', // Ganti dengan origin frontend
    credentials: true // Penting untuk withCredentials
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser()); // Tambahan

// hello api
app.get('/api/hello', (req, res) => {
    console.log("Insecure API accessed"); // Insecure: logs every access
    res.send('Hello, insecure API!');
});

app.use('/api', authRoutes);
app.use('/api', arrivalRoutes);
app.use('/api', uploadRoutes);
app.use('/api', userRoutes);

app.use((err, req, res, next) => {
    // Insecure: expose full error
    console.error(err);
    res.status(500).send(err);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Insecure API running on ${PORT}`));
