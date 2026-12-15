import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get the logged-in customer's authentication token
  const getToken = () => {
    return (
      localStorage.getItem("stitchora-token") ||
      sessionStorage.getItem("stitchora-token")
    );
  };

  // Fetch orders from MongoDB through the backend
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const token = getToken();

        if (!token) {
          setError("Please log in to view your orders.");
          return;
        }

        const response = await API.get("/orders/my-orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setOrders(response.data.orders || []);
      } catch (err) {
        console.error("Unable to fetch orders:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load your orders. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Format date
  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Format currency
  const formatPrice = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN");
  };

  // Display appropriate status colours
  const getStatusStyle = (status) => {
    const styles = {
      PENDING: "bg-yellow-100 text-yellow-800",
      CONFIRMED: "bg-blue-100 text-blue-800",
      PROCESSING: "bg-purple-100 text-purple-800",
      SHIPPED: "bg-indigo-100 text-indigo-800",
      DELIVERED: "bg-green-100 text-green-800",
      CANCELLED: "bg-red-100 text-red-800",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF]">
      {/* Header */}
      <section className="bg-[#244B3C] text-white py-16 px-6 text-center">
        <p className="text-[#A8B5A0] uppercase tracking-[4px] text-sm mb-4">
          Your Shopping Journey
        </p>

        <h1 className="text-4xl md:text-5xl font-bold mb-4">My Orders</h1>

        <p className="text-gray-200">
          Keep track of your sustainable fashion purchases.
        </p>
      </section>

      {/* Orders Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        {/* Loading */}
        {loading ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="text-5xl mb-5 animate-pulse">📦</div>

            <h2 className="text-xl font-bold text-[#244B3C]">
              Loading Your Orders...
            </h2>

            <p className="text-gray-500 mt-2">
              Please wait while we fetch your orders.
            </p>
          </div>
        ) : error ? (
          /* Error Message */
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="text-5xl mb-5">⚠️</div>

            <h2 className="text-2xl font-bold text-red-600 mb-3">
              Something Went Wrong
            </h2>

            <p className="text-gray-500 mb-8">{error}</p>

            <Link
              to="/login"
              className="inline-block bg-[#244B3C] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#C47B5A] transition"
            >
              Go to Login
            </Link>
          </div>
        ) : orders.length === 0 ? (
          /* Empty Orders */
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="text-6xl mb-5">📦</div>

            <h2 className="text-2xl font-bold text-[#244B3C] mb-4">
              No Orders Yet
            </h2>

            <p className="text-gray-500 mb-8">
              You haven't placed any orders yet. Explore our beautiful
              sustainable creations!
            </p>

            <Link
              to="/shop"
              className="inline-block bg-[#244B3C] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#C47B5A] transition"
            >
              Explore Shop
            </Link>
          </div>
        ) : (
          /* Order List */
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
              <h2 className="text-2xl font-bold text-[#244B3C]">
                Your Orders ({orders.length})
              </h2>

              <Link
                to="/shop"
                className="text-[#C47B5A] font-semibold hover:underline"
              >
                Continue Shopping →
              </Link>
            </div>

            {orders.map((order) => {
              const subtotal = Math.max(
                0,
                Number(order.totalAmount || 0) -
                  Number(order.deliveryCharge || 0),
              );

              const address = order.shippingAddress || {};

              return (
                <div
                  key={order._id}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden"
                >
                  {/* Order Header */}
                  <div className="bg-[#F1F3ED] p-6 flex flex-col md:flex-row justify-between gap-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Order ID</p>

                      <h3 className="font-bold text-[#244B3C] break-all">
                        {order._id}
                      </h3>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">Order Date</p>

                      <p className="font-semibold text-[#292D29]">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">Order Status</p>

                      <span
                        className={`inline-block px-4 py-1 rounded-full text-sm font-semibold ${getStatusStyle(
                          order.orderStatus,
                        )}`}
                      >
                        {order.orderStatus}
                      </span>
                    </div>
                  </div>

                  {/* Products */}
                  <div className="p-6">
                    <h4 className="font-bold text-[#244B3C] mb-5">
                      Ordered Products
                    </h4>

                    <div className="space-y-5">
                      {order.products?.map((item, index) => (
                        <div
                          key={item._id || item.productId || index}
                          className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
                        >
                          <img
                            src={item.image || "/placeholder.png"}
                            alt={item.name}
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                            className="w-20 h-20 object-cover rounded-xl"
                          />

                          <div className="flex-1">
                            <h5 className="font-semibold text-[#292D29]">
                              {item.name}
                            </h5>

                            <p className="text-sm text-gray-500">
                              Quantity: {item.quantity}
                            </p>

                            <p className="text-sm text-gray-500">
                              Artist: {item.artistName || "Not specified"}
                            </p>
                          </div>

                          <p className="font-bold text-[#244B3C]">
                            ₹{formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <hr className="my-6 border-gray-200" />

                    {/* Order Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Delivery Address */}
                      <div>
                        <h4 className="font-bold text-[#244B3C] mb-3">
                          Delivery Address
                        </h4>

                        <p className="text-gray-600 text-sm leading-relaxed">
                          {address.fullName}
                          <br />
                          {address.address}
                          <br />
                          {address.city}, {address.state}
                          <br />
                          PIN: {address.pincode}
                          <br />
                          Phone: {address.phone}
                        </p>
                      </div>

                      {/* Payment Summary */}
                      <div>
                        <h4 className="font-bold text-[#244B3C] mb-3">
                          Payment Summary
                        </h4>

                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-500">Subtotal</span>

                            <span>₹{formatPrice(subtotal)}</span>
                          </div>

                          <div className="flex justify-between">
                            <span className="text-gray-500">Delivery</span>

                            <span>₹{formatPrice(order.deliveryCharge)}</span>
                          </div>

                          <div className="flex justify-between font-bold text-lg text-[#244B3C] pt-3 border-t">
                            <span>Total</span>

                            <span>₹{formatPrice(order.totalAmount)}</span>
                          </div>

                          <p className="text-gray-500 pt-2">
                            Payment Method:{" "}
                            {order.paymentMethod === "COD"
                              ? "Cash on Delivery"
                              : "UPI (Demo)"}
                          </p>

                          <p className="text-gray-500">
                            Payment Status:{" "}
                            <span className="font-semibold">
                              {order.paymentStatus}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default MyOrders;
