const express = require("express");
const Certificate = require("../models/Certificate");
const User = require("../models/User");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

router.get("/dashboard", protect, adminOnly, async (req, res) => {
    try {
        const [
            totalUsers,
            totalCertificates,
            pending,
            verified,
            suspicious
        ] = await Promise.all([
            User.countDocuments(),
            Certificate.countDocuments(),
            Certificate.countDocuments({ status: "PENDING" }),
            Certificate.countDocuments({ status: "VERIFIED" }),
            Certificate.countDocuments({ status: "SUSPICIOUS" })
        ]);

        res.json({
            totalUsers,
            totalCertificates,
            pending,
            verified,
            suspicious
        });
    } catch (error) {
        res.status(500).json({ message: "Unable to load dashboard" });
    }
});

router.get("/certificates", protect, adminOnly, async (req, res) => {
    try {
        const certificates = await Certificate.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.json(certificates);
    } catch (error) {
        res.status(500).json({ message: "Unable to fetch certificates" });
    }
});

module.exports = router;
