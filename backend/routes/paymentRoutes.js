const express = require("express");
const router = express.Router();

const { getSettings, updateSettings } = require("../controllers/paymentController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// Public: checkout needs to read enabled payment methods.
router.get("/settings", getSettings);

// Admin only: update payment configuration.
router.put("/settings", protect, adminOnly, updateSettings);

module.exports = router;
