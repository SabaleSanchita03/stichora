const express = require("express");

const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getOrderById,
} = require("../controllers/orderController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Create a new order
router.post(
  "/",
  protect,
  authorize("CUSTOMER"),
  createOrder
);

// Get all orders of logged-in customer
router.get(
  "/my-orders",
  protect,
  authorize("CUSTOMER"),
  getMyOrders
);

// Get a particular order
router.get(
  "/:id",
  protect,
  authorize("CUSTOMER"),
  getOrderById
);

module.exports = router;