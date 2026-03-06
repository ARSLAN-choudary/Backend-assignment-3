const express = require("express");
const router = express.Router();
const validateBook = require("../middlewares/validateBook");
const bookController = require("../controllers/bookController");

// CRUD routes
router.get("/", bookController.getAllBooks);
router.get("/search", bookController.searchBooks);
router.get("/genre/:genre", bookController.getBooksByGenre);
router.get("/:id", bookController.getBookById);

router.post("/", validateBook, bookController.createBook);
router.put("/:id", validateBook, bookController.updateBook);
router.delete("/:id", bookController.deleteBook);

module.exports = router;