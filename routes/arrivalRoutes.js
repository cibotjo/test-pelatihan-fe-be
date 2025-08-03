const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const multer = require('multer');
const path = require('path');
const {
    createArrival,
    getArrivals,
    getArrivalById,
    approveArrival,
    rejectArrival
} = require('../controllers/arrivalController');

// Konfigurasi multer untuk upload file
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage: storage });


// Gunakan middleware multer untuk menangani multipart/form-data
router.post('/arrivals', upload.fields([
    { name: 'face_photo', maxCount: 1 },
    { name: 'vaccine_card', maxCount: 1 }
]), (req, res, next) => {
    // Tambahkan URL file ke body jika file diupload
    if (req.files) {
        if (req.files['face_photo']) {
            req.body.face_photo_url = `/uploads/${req.files['face_photo'][0].filename}`;
        }
        if (req.files['vaccine_card']) {
            req.body.vaccine_card_url = `/uploads/${req.files['vaccine_card'][0].filename}`;
        }
    }
    next();
}, createArrival);
router.get('/arrivals', getArrivals);
router.get('/arrivals/:id', getArrivalById);
router.post('/arrivals/:id/approve', adminAuth, approveArrival); // Gunakan adminAuth
router.post('/arrivals/:id/reject', adminAuth, rejectArrival); // Gunakan adminAuth juga untuk reject

module.exports = router;
