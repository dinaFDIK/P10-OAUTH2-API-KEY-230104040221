// models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ['admin', 'user'], default: 'user' }
}, { timestamps: true });


userSchema.pre('save', async function() {
    // Cek apakah field password diubah atau merupakan dokumen baru 
    if (!this.isModified('password')) {
        return; 
    }
    // Lakukan Hashing [cite: 348]
    const salt = await bcrypt.genSalt(10); 
    this.password = await bcrypt.hash(this.password, salt);
});

// --- Method Instance: Membandingkan Password Saat Login [cite: 352]
userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password); 
};

const User = mongoose.model('User', userSchema);
module.exports = User;