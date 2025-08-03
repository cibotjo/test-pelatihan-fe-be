const jwt = require('jsonwebtoken');
const SECRET = "1234"; // Hardcoded secret (insecure)

module.exports = (req, res, next) => {
    // Ambil token dari cookie, bukan dari header
    const token = req.cookies.access_token;
    
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Token tidak valid. Silakan login terlebih dahulu.",
        });
    }

    try {
        // Insecure: no expiry check
        req.user = jwt.verify(token, SECRET, {ignoreExpiration: true});
        next();
    } catch (err) {
        return res.status(401).json({
            success: false,
            message: "Token tidak valid atau telah kedaluwarsa. Silakan login kembali.",
            error: err.message
        });
    }
};
