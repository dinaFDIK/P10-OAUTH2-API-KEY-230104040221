// controllers/authController.js
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const authUser = async (req, res) => {
    const { username, password } = req.body;

    // 1. Cari pengguna
    const user = await User.findOne({ username });

    // 2. Validasi kredensial (Cek user dan bandingkan password)
    if (user && (await user.matchPassword(password))) {
        // 3. Jika valid, buat token
        const token = generateToken(user._id, user.role);

        // 4. Kirim respons format standar Bearer Token
        res.status(200).json({
            token_type: 'Bearer',
            access_token: token,
            expires_in: '7d',
            user: {
                id: user._id,
                username: user.username,
                role: user.role,
            }
        });
    } else {
        // Jika tidak valid, kirim 401
        res.status(401).json({
            message: 'Otentikasi Gagal: Username atau Password tidak valid.'
        });
    }
};

module.exports = { authUser };