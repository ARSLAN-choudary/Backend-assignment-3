const mongoose = require('mongoose');

const currentYear = new Date().getFullYear();

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, minlength: 3 },
  author: { type: String, required: true },
  year: { type: Number, required: true, min: 1000, max: currentYear },
  genre: { 
    type: String, 
    required: true, 
    enum: ['Fiction', 'Non-Fiction', 'Science', 'History', 'Biography', 'Mystery', 'Fantasy', 'Programming']
  },
  pages: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 },
  inStock: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Book", bookSchema);