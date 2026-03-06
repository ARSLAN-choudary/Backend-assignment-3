module.exports = (req, res, next) => {
  const { title, author, year, genre, pages, price } = req.body;
  const currentYear = new Date().getFullYear();

  if (!title || title.length < 3)
    return res.status(400).json({ message: "Title is required and must be at least 3 characters" });

  if (!author)
    return res.status(400).json({ message: "Author is required" });

  if (!year || year < 1000 || year > currentYear)
    return res.status(400).json({ message: `Year is required and must be between 1000 and ${currentYear}` });

  if (!genre)
    return res.status(400).json({ message: "Genre is required" });

  if (!pages || pages < 1)
    return res.status(400).json({ message: "Pages must be at least 1" });

  if (price == null || price < 0)
    return res.status(400).json({ message: "Price must be at least 0" });

  next();
};