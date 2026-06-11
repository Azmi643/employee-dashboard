const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    password: { type: String, required: true }, // Ab plain text password store hoga
    city: {
        type: String,
        Enum: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata'],
        required: true
    },

}, { timestamps: true, collection: 'users' });

userSchema.index({ name: 1, city: 1 }, { unique: true }); // Unique index for name and city fields
module.exports = mongoose.model('User', userSchema);