const jwt = require('jsonwebtoken');
/** @type {import('pg').Pool} */
const pool = require('../db');
const SECRET = "1234"; // Hardcoded secret

exports.login = async (req, res) => {
    const {email, password} = req.body;

    try {
        const user = await pool.query(`SELECT *
                                       FROM users
                                       WHERE username = '${email}'
                                         AND password = '${password}'`);
        // Insecure: SQL injection possible

        if (user.rowCount === 0) return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });

        const token = jwt.sign(user.rows[0], SECRET); // No expiry
        
        // Set token sebagai httpOnly cookie
        res.cookie('access_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // Gunakan HTTPS di production
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000 // 1 hari
        });
        
        res.json({
            success: true,
            data: {
                user: {
                    id: user.rows[0].id,
                    username: user.rows[0].username
                }
            },
            message: "Login successful"
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        })
    }
};
