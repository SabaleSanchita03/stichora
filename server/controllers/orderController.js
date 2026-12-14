const mongoose = require("mongoose");
const Order = require("../models/Order");

// Fixed delivery charge for this development version
const DELIVERY_CHARGE = 50;

// ==========================================
// CREATE NEW ORDER
// ==========================================

const createOrder = async (req, res) => {
  try {
    const {
      products,
      shippingAddress,
      paymentMethod,
    } = req.body;

    // Validate products
    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty.",
      });
    }

    // Validate shipping address
    const requiredFields = [
      "fullName",
      "phone",
      "address",
      "city",
      "state",
      "pincode",
    ];

    if (!shippingAddress) {
      return res.status(400).json({
        success: false,
        message: "Shipping address is required.",
      });
    }

    for (const field of requiredFields) {
      if (
        !shippingAddress[field] ||
        !String(shippingAddress[field]).trim()
      ) {
        return res.status(400).json({
          success: false,
          message: `${field} is required.`,
        });
      }
    }

    // Validate phone and PIN code
    if (!/^[6-9]\d{9}$/.test(shippingAddress.phone)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10-digit mobile number.",
      });
    }

    if (!/^[1-9]\d{5}$/.test(shippingAddress.pincode)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 6-digit PIN code.",
      });
    }

    // Validate payment method
    if (!["COD", "ONLINE"].includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method.",
      });
    }

    // Validate and prepare products
    const cleanedProducts = [];

    for (const product of products) {
      const price = Number(product.price);
      const quantity = Number(product.quantity);

      if (
        !product.productId ||
        !product.name ||
        !Number.isFinite(price) ||
        price < 0 ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid product information.",
        });
      }

      cleanedProducts.push({
        productId: String(product.productId),
        name: String(product.name).trim(),
        image: product.image || "",
        price,
        quantity,
        artistName: product.artistName || "",
      });
    }

    // Calculate subtotal
    const subtotal = cleanedProducts.reduce((total, product) => {
      return total + product.price * product.quantity;
    }, 0);

    // Calculate final total on backend
    const totalAmount = subtotal + DELIVERY_CHARGE;

    // Create order
    const order = await Order.create({
      customer: req.user._id,
      products: cleanedProducts,
      deliveryCharge: DELIVERY_CHARGE,
      totalAmount,

      shippingAddress: {
        fullName: shippingAddress.fullName.trim(),
        phone: shippingAddress.phone,
        address: shippingAddress.address.trim(),
        city: shippingAddress.city.trim(),
        state: shippingAddress.state.trim(),
        pincode: shippingAddress.pincode,
      },

      paymentMethod,

      paymentStatus: "PENDING",
      orderStatus: "PENDING",
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order,
    });
  } catch (error) {
    console.error("Create Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to place your order.",
    });
  }
};

// ==========================================
// GET ALL ORDERS OF LOGGED-IN CUSTOMER
// ==========================================

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      customer: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Get My Orders Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch your orders.",
    });
  }
};

// ==========================================
// GET SINGLE ORDER
// ==========================================

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findOne({
      _id: id,
      customer: req.user._id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    return res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("Get Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch order.",
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
};