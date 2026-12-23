const express = require("express");
const Book = require("../models/Book");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json(book);
    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500)
            .json({ message: "Unable to retrieve book" });
    }
});
function requireLogin(req, res, next) {
    if (!req.session?.userId) {
        return res.status(401).json({
            message: "Login required"
        });
    }
    next();
}

router.post("/", requireLogin, async (req, res) => {
    try {
        const { title, author, category, year,image,note } = req.body;

        const book = await Book.create({
            title,
            author,
            category,
            year,image,note,
            owner: req.session.userId
        });

        res.status(201).json(book);
    } catch (error) {
        res.status(error.name === "ValidationError" ? 400 : 500)
            .json({ message: "Unable to add book" });
    }
});

router.put("/:id", requireLogin, async (req, res) => {
    try {
        const { title, author, category, year,image,note } = req.body;

        const book = await Book.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.session.userId
            },
            { title, author, category, year,image,note },
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({
                message: "Book not found or access denied"
            });
        }

        res.status(200).json(book);
    } catch (error) {
        res.status(["ValidationError", "CastError"].includes(error.name) ? 400 : 500)
            .json({ message: "Unable to update book" });
    }
});

router.delete("/:id", requireLogin, async (req, res) => {
    try {
        const book = await Book.findOneAndDelete({
            _id: req.params.id,
            owner: req.session.userId
        });

        if (!book) {
            return res.status(404).json({
                message: "Book not found or access denied"
            });
        }

        res.status(200).json({
            message: "Book deleted successfully"
        });
    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500)
            .json({ message: "Unable to delete book" });
    }
});
module.exports = router;