const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    
    // ১. ডেসক্রিপশন দুই ভাগে ভাগ করা হলো
    shortDescription: { type: String, required: true }, // কার্ডে দেখাবে
    description: { type: String, required: true },      // ডিটেইলস পেজে ছবির নিচে (Long)
    
    category: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    stock: { type: Number, required: true, default: 0 },
    
    // ২. ইমেজ এবং ভিডিও
    image: { type: String, required: true }, // আপাতত লিংক/পাথ থাকবে
    video: { type: String }, // ভিডিও অপশনাল (লিংক বা পাথ)
    
    isFlashSale: { type: Boolean, default: false }
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', productSchema);
module.exports = Product;