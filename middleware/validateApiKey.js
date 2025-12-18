// middleware/validateApiKey.js
const ApiKey = require('../models/ApiKey');

/**
 * Middleware untuk memvalidasi API Key dari header X-API-KEY.
 * Jika valid, request akan dilanjutkan (next()).
 * Jika tidak valid, akan mengembalikan 401 Unauthorized.
 */
const validateApiKey = async (req, res, next) => {
    // 1. Ekstrak key dari header 'x-api-key'
    const apikey = req.header('x-api-key');

    // 2. Periksa keberadaan key
    if (!apikey) {
        return res.status(401).json({
            message: 'Akses Ditolak: API Key tidak ditemukan di header "x-api-key".'
        });
    }

    try {
        // 3. Cari key di database dan pastikan statusnya 'active'
        const existingKey = await ApiKey.findOne({
            key: apikey,
            status: 'active'
        });

        if (!existingKey) {
            return res.status(401).json({
                message: 'Akses Ditolak: API Key tidak valid atau sudah dicabut.'
            });
        }

        // 4. (Opsional) Sematkan data key ke request untuk logging/limit
        req.apiKey = existingKey;

        // 5. Lanjut ke handler route berikutnya
        next();
    } catch (error) {
        console.error('API Key Validation Error:', error);
        return res.status(500).json({ message: 'Internal Server Error selama validasi API Key.' });
    }
};

module.exports = validateApiKey;