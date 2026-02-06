const mongoose = require('mongoose');

const eventSchema = mongoose.Schema({
    name: { type: String, required: true }, // e.g., "Winter Flash Sale"
    description: { type: String },
    banner: { type: String }, 
    discountPercentage: { type: Number }, // Global discount for this event
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    // Ei event-e kon kon product thakbe tader ID
    products: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);