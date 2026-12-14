const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["CUSTOMER", "ARTIST", "ADMIN"],
      default: "CUSTOMER",
    },

    location: {
      type: String,
      trim: true,
    },

    // Artist-specific information
    specialty: {
      type: String,
    },

    experience: {
      type: String,
    },

    description: {
      type: String,
    },

    // Artist verification status
    isVerified: {
      type: Boolean,
      default: false,
    },

    // Account status
    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE", "BLOCKED"],
      default: "ACTIVE",
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;