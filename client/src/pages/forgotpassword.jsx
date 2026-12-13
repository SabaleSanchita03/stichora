import { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage(
      "If an account exists with this email, password reset instructions will be sent.",
    );

    console.log("Password reset requested for:", email);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 md:p-10">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold text-[#244B3C]">
          Stitchora<span className="text-[#C47B5A]">.</span>
        </Link>

        {/* Icon */}
        <div className="text-center mt-10 mb-7">
          <div className="w-20 h-20 bg-[#E9EDE6] rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">🔐</span>
          </div>

          <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
            Account Recovery
          </p>

          <h1 className="text-3xl font-bold text-[#244B3C] mb-3">
            Forgot Password?
          </h1>

          <p className="text-gray-500 leading-relaxed">
            Don't worry! Enter your registered email address and we'll help you
            reset your password.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
              placeholder="example@email.com"
              required
              autoComplete="email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#244B3C] focus:ring-1 focus:ring-[#244B3C]"
            />
          </div>

          {/* Message */}
          {message && (
            <div className="bg-[#F0F4EF] text-[#244B3C] p-4 rounded-lg text-sm mb-5">
              {message}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#244B3C] text-white py-3.5 rounded-lg font-semibold hover:bg-[#C47B5A] transition duration-300"
          >
            Send Reset Instructions
          </button>
        </form>

        {/* Back to Login */}
        <div className="text-center mt-7">
          <Link
            to="/login"
            className="text-[#C47B5A] font-semibold hover:underline"
          >
            ← Back to Login
          </Link>
        </div>

        <p className="text-center text-gray-400 text-xs mt-8">
          Every Thread Deserves a New Story.
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
