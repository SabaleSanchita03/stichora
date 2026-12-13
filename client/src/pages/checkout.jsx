import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();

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

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Place demo order
  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0 || isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      const orderDetails = {
        orderId: `ST-${Date.now()}`,
        customer: { ...formData },
        products: cartItems.map((item) => ({ ...item })),
        subtotal: totalPrice,
        deliveryCharge,
        total: finalTotal,
        paymentMethod: formData.paymentMethod,
        orderDate: new Date().toISOString(),
        status: "Order Placed",
      };

      // Get previously saved orders
      const savedOrders = JSON.parse(
        localStorage.getItem("stitchora-orders") || "[]",
      );

      // Save the new order
      localStorage.setItem(
        "stitchora-orders",
        JSON.stringify([orderDetails, ...savedOrders]),
      );

      console.log("Order Details:", orderDetails);

      setOrder(orderDetails);
      clearCart();
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Order Success Screen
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

          <div className="bg-[#F8F5EF] rounded-xl p-5 text-left mb-8 space-y-3">
            <div className="flex justify-between gap-3">
              <span className="text-gray-600">Order ID</span>
              <span className="font-semibold text-[#244B3C]">
                {order.orderId}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Payment Method</span>
              <span className="font-semibold">
                {order.paymentMethod === "COD"
                  ? "Cash on Delivery"
                  : "UPI (Demo)"}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Order Total</span>
              <span className="font-bold text-[#244B3C]">
                ₹{order.total.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-6">
            This is a demo order confirmation. Your order has not yet been saved
            to a database or sent for delivery.
          </p>

          <Link
            to="/shop"
            className="inline-block bg-[#244B3C] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#C47B5A] transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // Empty Cart Screen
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

                    <label className="flex items-center gap-4 border border-gray-300 rounded-xl p-5 cursor-pointer hover:border-[#244B3C]">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="UPI"
                        checked={formData.paymentMethod === "UPI"}
                        onChange={handleChange}
                      />

                      <div>
                        <p className="font-semibold text-[#244B3C]">
                          UPI Payment
                        </p>

                        <p className="text-sm text-gray-500">
                          Demo selection only. No payment will be processed.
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

                {/* Place Order */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#244B3C] text-white py-4 rounded-lg font-semibold mt-8 hover:bg-[#C47B5A] transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Processing..." : "Place Order"}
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
