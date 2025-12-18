// seeders/seed.js
require('dotenv').config();

const mongoose = require('mongoose');
const User = require('../models/User');
const ApiKey = require('../models/ApiKey');
const Product = require('../models/Product');

const MONGODB_URI = process.env.MONGODB_URI;

// Data Inisialisasi
const products = [
    { name: 'Laptop Gaming Pro', price: 15000000, stock: 10, description: 'Laptop performa tinggi.' },
    { name: 'Monitor 4K Ultra', price: 5000000, stock: 25, description: 'Monitor dengan resolusi terbaik.' },
    { name: 'Keyboard Mekanik', price: 1500000, stock: 50, description: 'Keyboard dengan switch tactile.' },
    { name: 'Mouse Wireless Ergonomis', price: 500000, stock: 30, description: 'Mouse nyaman untuk pemakaian lama.' }
];

const users = [
    // Password mentah akan di-hash oleh hook di User Model [cite: 374]
    { username: 'admin', password: 'password123', role: 'admin' },
    { username: 'userbiasa', password: 'userpass', role: 'user' },
];

const apikeys = [
    { key: 'PRACTICUM_API_KEY_A_1234567890', owner: 'Public App Client A', status: 'active' }, 
    { key: 'PUBLIC_VIEW_ONLY_KEY_B_ABCDEFG', owner: 'Public App Client B', status: 'active' }, 
];

const seedDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI); 
        console.log('✅ Koneksi MongoDB Berhasil!'); 

        // 2. Hapus Data Lama [cite: 386]
        await Product.deleteMany(); 
        await User.deleteMany(); 
        await ApiKey.deleteMany();
        console.log('✅ Data Lama (Products, Users, API Keys) Berhasil Dihapus.'); 

        // 3. Masukkan Data Produk
        await Product.insertMany(products);
        console.log(`[+] Produk (${products.length} item) berhasil dimasukkan.`); 

        // 4. Masukkan Data User (Memastikan Hashing Terjadi) [cite: 396]
        for (const userData of users) { 
            const user = new User(userData);
            await user.save(); // save() memicu hook pre('save') [cite: 400]
        }
        console.log(`[+] User (${users.length} item) berhasil dimasukkan (Password telah di-hash).`); 

        // 5. Masukkan Data API Key
        await ApiKey.insertMany(apikeys);
        console.log(`[+] API Key (${apikeys.length} item) berhasil dimasukkan.`);
        console.log('\n🎉 Proses Seeding Database Berhasil! Semua data siap. 🎉'); 

    } catch (error) {
        console.error('❌ GAGAL dalam proses Seeding:', error.message);
        console.error('Penyebab: Periksa URI di .env, atau masalah di hook User Model.');
        process.exit(1);
    } finally {
        await mongoose.connection.close();
    }
};

seedDB();