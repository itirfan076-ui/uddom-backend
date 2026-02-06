const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// 1. GET ALL PRODUCTS (With Smart Search)
// @route GET /api/products
router.get('/', async (req, res) => {
  try {
    let query = {};

    // Smart Dictionary
    const synonyms = {
      "tshirt": "t-shirt", "sirt": "t-shirt",
      "juta": "shoes", "shoe": "shoes",
      "panjabi": "punjabi",
      "vat": "rice", "ranna": "cooker"
    };

    if (req.query.keyword) {
      let searchTerms = req.query.keyword.toLowerCase().split(" ").filter(term => term.trim() !== "");
      
      // Translate terms using dictionary
      searchTerms = searchTerms.map(term => synonyms[term] || term);

      const regexConditions = searchTerms.map(term => ({
        title: { $regex: term, $options: 'i' }
      }));

      query = { $and: regexConditions };
    }

    if (req.query.category) {
      query.category = req.query.category;
    }

    const products = await Product.find(query);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// 2. GET SINGLE PRODUCT (এই রাউটটি সম্ভবত মিসিং ছিল)
// @route GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    // যদি ID ফরম্যাট ভুল হয় বা সার্ভার এরর হয়
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// 3. CREATE PRODUCT
// @route POST /api/products
router.post('/', async (req, res) => {
  const { 
    title, shortDescription, description, category, 
    price, originalPrice, stock, image, video, isFlashSale 
  } = req.body;

  try {
    const product = new Product({
      title,
      shortDescription,
      description,
      category,
      price,
      originalPrice,
      stock,
      image,
      video,
      isFlashSale
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: 'Invalid product data', error: error.message });
  }
});

module.exports = router;