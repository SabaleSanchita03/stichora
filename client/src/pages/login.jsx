import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMessage("");
    setMessageType("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    const email = formData.email.trim().toLowerCase();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    if (formData.password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      setMessageType("error");
      return;
    }

    setIsLoading(true);

    try {
      // Send login details to Express backend
      const response = await API.post("/auth/login", {
        email,
        password: formData.password,
      });

      const { token, user } = response.data;

      if (!token || !user) {
        throw new Error("Invalid response received from server.");
      }

      // Clear previously stored login information
      localStorage.removeItem("stitchora-token");
      localStorage.removeItem("stitchora-user");
      sessionStorage.removeItem("stitchora-token");
      sessionStorage.removeItem("stitchora-user");

      // Remember Me controls where login information is stored
      const storage = formData.rememberMe ? localStorage : sessionStorage;

      storage.setItem("stitchora-token", token);
      storage.setItem("stitchora-user", JSON.stringify(user));

      setMessage("Login successful! Welcome to Stitchora.");
      setMessageType("success");

      // Redirect according to user role
      setTimeout(() => {
        if (user.role === "CUSTOMER") {
          navigate("/customer-dashboard");
        } else if (user.role === "ARTIST") {
          navigate("/artist-dashboard");
        } else if (user.role === "ADMIN") {
          navigate("/admin-dashboard");
        } else {
          navigate("/");
        }
      }, 800);
    } catch (err) {
      console.error("Login error:", err);

      setMessage(
        err.response?.data?.message ||
          err.message ||
          "Unable to login. Please try again.",
      );

      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Section */}
        <div className="bg-[#244B3C] text-white p-10 md:p-12 flex flex-col justify-center">
          <Link to="/" className="text-3xl font-bold mb-10">
            Stitchora<span className="text-[#C47B5A]">.</span>
          </Link>

          <p className="text-[#A8B5A0] uppercase tracking-widest text-sm mb-4">
            Every Thread Deserves a New Story
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Welcome Back to
            <span className="text-[#C47B5A]"> Stitchora.</span>
          </h1>

          <p className="text-gray-200 leading-relaxed mb-10">
            Your sustainable fashion journey continues here. Discover unique
            creations, connect with talented artists and give your old clothes a
            beautiful new life.
          </p>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <span className="text-2xl">♻️</span>
              <p className="text-gray-200">Make sustainable fashion choices.</p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-2xl">🧵</span>
              <p className="text-gray-200">Explore creative transformations.</p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-2xl">🌱</span>
              <p className="text-gray-200">Support independent artists.</p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="mb-9">
            <p className="text-[#C47B5A] uppercase tracking-widest text-sm mb-2">
              Welcome Back
            </p>

            <h2 className="text-3xl font-bold text-[#244B3C] mb-2">
              Login to Your Account
            </h2>

            <p className="text-gray-500">Enter your details to continue.</p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="mb-6">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@email.com"
                required
                autoComplete="email"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#244B3C] focus:ring-1 focus:ring-[#244B3C]"
              />
            </div>

            {/* Password */}
            <div className="mb-5">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  minLength={8}
                  autoComplete="current-password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-20 outline-none focus:border-[#244B3C] focus:ring-1 focus:ring-[#244B3C]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#C47B5A]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between gap-3 mb-7">
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="accent-[#244B3C]"
                />
                Remember me
              </label>

              <Link
                to="/forgot-password"
                className="text-sm text-[#C47B5A] font-semibold hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Message */}
            {message && (
              <div
                role="status"
                aria-live="polite"
                className={`mb-5 p-4 rounded-lg text-sm ${
                  messageType === "error"
                    ? "bg-red-50 text-red-700 border border-red-200"
                    : "bg-[#F0F4EF] text-[#244B3C] border border-[#A8B5A0]"
                }`}
              >
                {message}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#244B3C] text-white py-3.5 rounded-lg font-semibold hover:bg-[#C47B5A] transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Please wait..." : "Login to Account"}
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-gray-600 text-sm mt-8">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-[#C47B5A] font-semibold hover:underline"
            >
              Create Account
            </Link>
          </p>

          <p className="text-center text-gray-400 text-xs mt-6">
            Every Thread Deserves a New Story.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
