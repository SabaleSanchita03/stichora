const express = require("express");

const router = express.Router();

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Any logged-in user
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Profile accessed successfully!",
    user: req.user,
  });
});

// Customer-only route
router.get(
  "/customer-dashboard",
  protect,
  authorize("CUSTOMER"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome to your Customer Dashboard!",
    });
  }
);

// Artist-only route
router.get(
  "/artist-dashboard",
  protect,
  authorize("ARTIST"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome to your Artist Dashboard!",
    });
  }
);

// Admin-only route
router.get(
  "/admin-dashboard",
  protect,
  authorize("ADMIN"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome to your Admin Dashboard!",
    });
  }
);

module.exports = router;