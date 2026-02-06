const mongoose = require('mongoose');

// Sub-Category Schema: Jeta Main Category-r bhetore array hishebe thakbe
const subCategorySchema = mongoose.Schema({
  name: { 
    type: String, 
    required: true,
    trim: true 
  }
});

const categorySchema = mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      unique: true,
      trim: true 
    },
    // Sub-categories array field add kora holo
    subCategories: [subCategorySchema],
    
    // Future update-er jonno icon field (Optional)
    icon: { 
      type: String, 
      default: '' 
    }
  },
  { timestamps: true }
);

// Model export
const Category = mongoose.model('Category', categorySchema);
module.exports = Category;