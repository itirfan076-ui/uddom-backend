const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean, required: true, default: false },
    
    // NEW: Address & Phone Fields
    address: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      phone: { type: String, default: '' }, // Very important for bKash/Delivery
    }
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model('User', userSchema);
module.exports = User;