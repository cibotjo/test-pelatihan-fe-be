const jwt = require('jsonwebtoken');
const SECRET = "1234"; // Hardcoded secret (insecure)

module.exports = (req, res, next) => {
    // Ambil token dari cookie
    const token = req.cookies.access_token;
    
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Token tidak valid. Silakan login terlebih dahulu.",
        });
    }

    try {
        // Verifikasi token
        req.user = jwt.verify(token, SECRET, {ignoreExpiration: true});
        
        // Periksa apakah user memiliki role admin
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: `Akses ditolak. Anda login sebagai ${req.user.username} dengan peran ${req.user.role}. Hanya admin yang dapat melakukan approval.`,
                userRole: req.user.role,
                userName: req.user.username
            });
        }
        
        next();
    } catch (err) {
        return res.status(401).json({
            success: false,
            message: "Token tidak valid atau telah kedaluwarsa. Silakan login kembali.",
            error: err.message
        });
    }
};