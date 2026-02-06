const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // This connects to your local MongoDB. 
    // If you have an Atlas (Cloud) link, replace the URL inside the quotes.
    // PASTE YOUR REAL LINK INSIDE THE QUOTES BELOW
const conn = await mongoose.connect('mongodb+srv://isirfan076:B63mJUAkvJw29Xx@cluster0.tlitxhv.mongodb.net/?appName=Cluster0');
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;