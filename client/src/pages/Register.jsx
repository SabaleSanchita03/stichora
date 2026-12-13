import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "CUSTOMER",
    location: "",
    specialty: "",
    experience: "",
    description: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    // Validate password
    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      // Get existing registered users
      const existingUsers = JSON.parse(
        localStorage.getItem("stitchora-users") || "[]",
      );

      // Check whether email already exists
      const emailExists = existingUsers.some(
        (user) =>
          user.email.toLowerCase() === formData.email.trim().toLowerCase(),
      );

      if (emailExists) {
        setError("An account with this email already exists.");
        return;
      }

      // Create user profile
      const newUser = {
        id: `USER-${Date.now()}`,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone,
        role: formData.role,
        location: formData.location,
        specialty: formData.role === "ARTIST" ? formData.specialty : "",
        experience: formData.role === "ARTIST" ? formData.experience : "",
        description: formData.role === "ARTIST" ? formData.description : "",
        status: "Active",
        createdAt: new Date().toISOString(),
      };

      // Save user profile
      const updatedUsers = [...existingUsers, newUser];

      localStorage.setItem("stitchora-users", JSON.stringify(updatedUsers));

      setMessage("Registration successful! Your account has been created.");

      // Clear form
      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        role: "CUSTOMER",
        location: "",
        specialty: "",
        experience: "",
        description: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      console.error("Registration error:", error);
      setError("Unable to complete registration. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-lg sm:p-10">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#244B3C]">Join Stitchora</h1>

          <p className="mt-2 text-gray-500">
            Create your account and give every thread a new story.
          </p>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-5 rounded-lg bg-red-100 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-5 rounded-lg bg-green-100 p-3 text-sm text-green-700">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Account Role */}
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              I want to register as
            </label>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            >
              <option value="CUSTOMER">Customer</option>
              <option value="ARTIST">Artist</option>
            </select>
          </div>

          {/* Name */}
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              pattern="[6-9][0-9]{9}"
              maxLength="10"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            />
          </div>

          {/* Location */}
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter your city"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            />
          </div>

          {/* Artist Fields */}
          {formData.role === "ARTIST" && (
            <div className="space-y-5 rounded-xl bg-[#F8F5EF] p-5">
              <h2 className="text-lg font-bold text-[#244B3C]">
                Artist Information
              </h2>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Specialisation
                </label>

                <select
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
                >
                  <option value="">Select your specialisation</option>
                  <option value="Saree Transformation">
                    Saree Transformation
                  </option>
                  <option value="Clothing Upcycling">Clothing Upcycling</option>
                  <option value="Handmade Bags">Handmade Bags</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Home Decor">Home Decor</option>
                  <option value="Memory Keepsakes">Memory Keepsakes</option>
                  <option value="Denim Upcycling">Denim Upcycling</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Experience
                </label>

                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="Example: 3 years"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  About Your Work
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Tell customers about your creative work..."
                  rows="4"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
                />
              </div>
            </div>
          )}

          {/* Password */}
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              minLength="8"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-lg bg-[#244B3C] py-3 font-semibold text-white transition hover:bg-[#19382D]"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#C47B5A] hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
