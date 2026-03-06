const Book = require("../models/Books");

// GET all books
exports.getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
};

// GET book by ID
exports.getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json(book);
  } catch (err) {
    next(err);
  }
};

// POST create book
exports.createBook = async (req, res, next) => {
  try {
    const newBook = new Book(req.body);
    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (err) {
    next(err);
  }
};

// PUT update book
exports.updateBook = async (req, res, next) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedBook) return res.status(404).json({ message: "Book not found" });
    res.status(200).json(updatedBook);
  } catch (err) {
    next(err);
  }
};

// DELETE book
exports.deleteBook = async (req, res, next) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// GET books by genre
exports.getBooksByGenre = async (req, res, next) => {
  try {
    const books = await Book.find({ genre: req.params.genre });
    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
};

// Search books by title
exports.searchBooks = async (req, res, next) => {
  try {
    const { title } = req.query;
    if (!title) return res.status(400).json({ message: "Title query parameter required" });

    const regex = new RegExp(title, "i");
    const books = await Book.find({ title: regex });
    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
};