const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// Start a fresh session for the logged-in user
function startSession(req, res, user, status) {
    req.session.regenerate((error) => {
        if (error) {
            return res.status(500).json({ message: "Server error" });
        }
        req.session.userId = user._id.toString();
        res.status(status).json(user);
    });
}

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        if (![name, email, password].every((v) => typeof v === "string" && v.trim())) {
            return res.status(400).json({ message: "Name, email and password are required" });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hash });

        startSession(req, res, user, 201);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "Email already registered" });
        }
        res.status(error.name === "ValidationError" ? 400 : 500)
            .json({ message: "Unable to register" });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email: email.trim().toLowerCase() })
            .select("+password");

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        startSession(req, res, user, 200);
    } catch (error) {
        res.status(500).json({ message: "Unable to log in" });
    }
});

router.post("/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({ message: "Unable to log out" });
        }
        res.clearCookie("connect.sid");
        res.status(200).json({ message: "Logged out" });
    });
});

router.get("/me", async (req, res) => {
    try {
        const user = req.session.userId && await User.findById(req.session.userId);

        if (!user) {
            return res.status(401).json({ message: "Not logged in" });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
