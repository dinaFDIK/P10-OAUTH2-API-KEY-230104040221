// middleware/validateToken.js
const jwt = require('jsonwebtoken');

/**
 * Middleware untuk memverifikasi JWT dari Authorization header (Bearer Token).
 */
const validateToken = async (req, res, next) => {
    let token;

    // 1. Cek header Authorization dengan format: Bearer <token>
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // 2. Ekstrak token (hilangkan kata 'Bearer ')
            token = req.headers.authorization.split(' ')[1];

            // 3. Verifikasi token menggunakan secret key dari .env
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 4. Lampirkan data pengguna (id dan role) ke objek req
            req.user = {
                id: decoded.id,
                role: decoded.role
            };

            // 5. Lanjut ke handler berikutnya
            next();
        } catch (error) {
            console.error('Token Verification Error:', error.message);
            return res.status(403).json({
                message: 'Akses Ditolak: Token tidak valid atau kedaluwarsa.'
            });
        }
    } else {
        // Jika token tidak ditemukan di header
        return res.status(403).json({
            message: 'Akses Ditolak: Tidak ada Token Bearer yang ditemukan.'
        });
    }
};

module.exports = validateToken;