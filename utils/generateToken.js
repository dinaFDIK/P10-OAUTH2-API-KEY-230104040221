// utils/generateToken.js
const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
    // Tanda tangan token dengan payload dan secret key
    return jwt.sign(
        { id, role }, 
        process.env.JWT_SECRET, 
        { expiresIn: '7d' } // Token kedaluwarsa dalam 7 hari
    );
};

module.exports = generateToken;