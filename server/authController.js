const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Register a new customer or artist
const registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      password,
      role,
      location,
      specialty,
      experience,
      description,
    } = req.body;

    // 1. Check required fields
    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // 2. Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // 3. Validate password
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    // 4. Allow only CUSTOMER or ARTIST registration
    const userRole = role || "CUSTOMER";

    if (!["CUSTOMER", "ARTIST"].includes(userRole)) {
      return res.status(400).json({
        success: false,
        message: "Invalid account role.",
      });
    }

    // 5. Check artist-specific information
    if (userRole === "ARTIST" && !specialty) {
      return res.status(400).json({
        success: false,
        message: "Please provide your artistic specialty.",
      });
    }

    // 6. Check whether email already exists
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // 7. Hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 8. Create a new user
    const newUser = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      role: userRole,
      location,
      specialty: userRole === "ARTIST" ? specialty : undefined,
      experience: userRole === "ARTIST" ? experience : undefined,
      description: userRole === "ARTIST" ? description : undefined,
    });

    // 9. Send response without password
    res.status(201).json({
      success: true,
      message: "Your Stitchora account has been created successfully!",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        location: newUser.location,
        isVerified: newUser.isVerified,
      },
    });

  } catch (error) {
    console.error("Registration Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error during registration.",
    });
  }
};

module.exports = { registerUser };