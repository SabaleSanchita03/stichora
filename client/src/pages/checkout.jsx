import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../services/api";

function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();

  const navigate = useNavigate();

  const deliveryCharge = cartItems.length > 0 ? 50 : 0;
  const finalTotal = totalPrice + deliveryCharge;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "COD",
  });

  const [order, setOrder] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // =====================================
  // HANDLE FORM INPUTS
  // =====================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // =====================================
  // PLACE ORDER
  // =====================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0 || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      // Get authentication token
      const token =
        localStorage.getItem("stitchora-token") ||
        sessionStorage.getItem("stitchora-token");

      if (!token) {
        setError("Your session has expired. Please log in again.");
        return;
      }

      // Prepare products for backend
      const products = cartItems.map((item) => ({
        productId: String(item.id),
        name: item.name,
        image: item.image || "",
        price: Number(item.price),
        quantity: Number(item.quantity),
        artistName: item.artistName || item.artist || "",
      }));

      // Prepare order information
      const orderData = {
        products,

        shippingAddress: {
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
          city: formData.city.trim(),
          state: formData.state.trim(),
          pincode: formData.pincode.trim(),
        },

        paymentMethod: formData.paymentMethod,
      };

      // Send order to backend
      const response = await API.post("/orders", orderData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.data.success || !response.data.order) {
        throw new Error("Unable to place your order.");
      }

      // Store actual order returned by MongoDB
      setOrder(response.data.order);

      // Clear cart only after successful order creation
      clearCart();
    } catch (err) {
      console.error("Checkout Error:", err);

      if (err.response?.status === 401) {
        setError("Your session has expired. Please log in again.");
      } else {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Something went wrong. Please try again.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // =====================================
  // ORDER SUCCESS SCREEN
  // =====================================

  if (order) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center px-6 py-16">
        <div className="bg-white max-w-lg w-full rounded-2xl shadow-lg p-10 text-center">
          <div className="w-20 h-20 bg-green-100 text-[#244B3C] rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
            ✓
          </div>

          <p className="text-sm uppercase tracking-widest text-[#C47B5A] mb-3">
            Thank You!
          </p>

          <h1 className="text-3xl font-bold text-[#244B3C] mb-4">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-600 leading-relaxed mb-6">
            Thank you for shopping with Stitchora. Every purchase gives fabric a
            new life.
          </p>

          {/* Order Details */}
          <div className="bg-[#F8F5EF] rounded-xl p-5 text-left mb-8 space-y-4">
            <div className="flex justify-between gap-3">
              <span className="text-gray-600">Order ID</span>

              <span className="font-semibold text-[#244B3C] break-all text-right">
                {order._id}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-gray-600">Payment Method</span>

              <span className="font-semibold">
                {order.paymentMethod === "COD"
                  ? "Cash on Delivery"
                  : "UPI (Demo)"}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-gray-600">Payment Status</span>

              <span className="font-semibold text-orange-600">
                {order.paymentStatus}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-gray-600">Order Status</span>

              <span className="font-semibold text-[#244B3C]">
                {order.orderStatus}
              </span>
            </div>

            <hr className="border-gray-200" />

            <div className="flex justify-between gap-3">
              <span className="text-gray-600">Order Total</span>

              <span className="font-bold text-[#244B3C]">
                ₹{Number(order.totalAmount).toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-6">
            Your order has been saved successfully in Stitchora. You can view
            your order history from your account.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/my-orders"
              className="bg-[#244B3C] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#C47B5A] transition"
            >
              View My Orders
            </Link>

            <Link
              to="/shop"
              className="border border-[#244B3C] text-[#244B3C] px-6 py-3 rounded-full font-semibold hover:bg-[#F8F5EF] transition"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // =====================================
  // EMPTY CART SCREEN
  // =====================================

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] flex flex-col items-center justify-center px-6">
        <div className="text-6xl mb-5">🛍️</div>

        <h1 className="text-3xl font-bold text-[#244B3C] mb-4">
          Your Cart Is Empty
        </h1>

        <p className="text-gray-600 mb-6 text-center">
          Add some beautiful sustainable creations before checkout.
        </p>

        <Link
          to="/shop"
          className="bg-[#244B3C] text-white px-6 py-3 rounded-lg hover:bg-[#C47B5A] transition"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  // =====================================
  // MAIN CHECKOUT PAGE
  // =====================================

  return (
    <div className="min-h-screen bg-[#F8F5EF]">
      {/* Header */}
      <section className="bg-[#244B3C] text-white py-16 px-6 text-center">
        <p className="text-[#A8B5A0] uppercase tracking-[4px] text-sm mb-4">
          Almost There
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Complete Your Order
        </h1>

        <p className="text-gray-200">
          A few more details and your creation will be on its way.
        </p>
      </section>

      {/* Checkout Content */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Delivery Information */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-2xl font-bold text-[#244B3C] mb-2">
                  Delivery Information
                </h2>

                <p className="text-gray-500 mb-8">
                  Enter the address where you would like your order delivered.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold mb-2">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#244B3C]"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@gmail.com"
                      autoComplete="email"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#244B3C]"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      pattern="[6-9][0-9]{9}"
                      maxLength={10}
                      minLength={10}
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#244B3C]"
                    />
                  </div>

                  {/* Address */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold mb-2">
                      Full Address
                    </label>

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House number, street, area..."
                      rows="3"
                      autoComplete="street-address"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#244B3C]"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Enter city"
                      autoComplete="address-level2"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#244B3C]"
                    />
                  </div>

                  {/* State */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      State
                    </label>

                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="Enter state"
                      autoComplete="address-level1"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#244B3C]"
                    />
                  </div>

                  {/* PIN Code */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      PIN Code
                    </label>

                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="6-digit PIN code"
                      pattern="[1-9][0-9]{5}"
                      maxLength={6}
                      minLength={6}
                      inputMode="numeric"
                      autoComplete="postal-code"
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#244B3C]"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mt-10">
                  <h2 className="text-2xl font-bold text-[#244B3C] mb-6">
                    Payment Method
                  </h2>

                  <div className="space-y-4">
                    {/* Cash on Delivery */}
                    <label className="flex items-center gap-4 border border-gray-300 rounded-xl p-5 cursor-pointer hover:border-[#244B3C]">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="COD"
                        checked={formData.paymentMethod === "COD"}
                        onChange={handleChange}
                      />

                      <div>
                        <p className="font-semibold text-[#244B3C]">
                          Cash on Delivery
                        </p>

                        <p className="text-sm text-gray-500">
                          Pay when your order arrives.
                        </p>
                      </div>
                    </label>

                    {/* UPI Demo */}
                    <label className="flex items-center gap-4 border border-gray-300 rounded-xl p-5 cursor-pointer hover:border-[#244B3C]">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="ONLINE"
                        checked={formData.paymentMethod === "ONLINE"}
                        onChange={handleChange}
                      />

                      <div>
                        <p className="font-semibold text-[#244B3C]">
                          UPI Payment
                        </p>

                        <p className="text-sm text-gray-500">
                          Demo selection only. No actual payment will be
                          processed.
                        </p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-2xl shadow-sm p-7 sticky top-28">
                <h2 className="text-2xl font-bold text-[#244B3C] mb-7">
                  Order Summary
                </h2>

                {/* Products */}
                <div className="space-y-5 mb-7">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />

                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-[#292D29] text-sm">
                          {item.name}
                        </h3>

                        <p className="text-gray-500 text-sm">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-semibold text-[#244B3C] text-sm whitespace-nowrap">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                <hr className="border-gray-200 mb-5" />

                {/* Price Details */}
                <div className="space-y-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>

                    <span>₹{totalPrice.toLocaleString("en-IN")}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Delivery</span>

                    <span>₹{deliveryCharge}</span>
                  </div>

                  <hr className="border-gray-200" />

                  <div className="flex justify-between text-lg font-bold text-[#244B3C]">
                    <span>Total</span>

                    <span>₹{finalTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div
                    role="alert"
                    className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mt-6 text-sm"
                  >
                    {error}

                    {error.includes("log in") && (
                      <Link
                        to="/login"
                        className="block font-semibold underline mt-2"
                      >
                        Go to Login
                      </Link>
                    )}
                  </div>
                )}

                {/* Place Order */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#244B3C] text-white py-4 rounded-lg font-semibold mt-8 hover:bg-[#C47B5A] transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Placing Order..." : "Place Order"}
                </button>

                <Link
                  to="/cart"
                  className="block text-center text-[#C47B5A] font-semibold mt-5 hover:underline"
                >
                  ← Back to Cart
                </Link>

                <p className="text-xs text-gray-400 text-center mt-6">
                  Thank you for choosing sustainable fashion.
                </p>
              </div>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}

export default Checkout;
