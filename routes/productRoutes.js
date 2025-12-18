// routes/productRoutes.js
const express = require('express');
const { 
    getPublicProducts, 
    createProduct, 
    updateProduct, 
    deleteProduct 
} = require('../controllers/productController');
const validateApiKey = require('../middleware/validateApiKey');
const validateToken = require('../middleware/validateToken');

const router = express.Router();

// --- Route Publik: Akses Read-Only (Dilindungi API Key)
// Endpoint: GET /api/v1/products/public
router.get('/public', validateApiKey, getPublicProducts);

// --- Route Privat: Akses CRUD (Dilindungi JWT / Bearer Token)
// Endpoint: POST /api/v1/products/private (Create)
router.post('/private', validateToken, createProduct);

// Endpoint: PUT /api/v1/products/private/:id (Update)
router.put('/private/:id', validateToken, updateProduct);

// Endpoint: DELETE /api/v1/products/private/:id (Delete)
router.delete('/private/:id', validateToken, deleteProduct);

module.exports = router;