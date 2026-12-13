import { useState } from "react";
import { Link } from "react-router-dom";

function MyOrders() {
  const [orders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stitchora-orders") || "[]");
    } catch (error) {
      console.error("Unable to load orders:", error);
      return [];
    }
  });

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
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
        {orders.length === 0 ? (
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

            {orders.map((order) => (
              <div
                key={order.orderId}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >
                {/* Order Header */}
                <div className="bg-[#F1F3ED] p-6 flex flex-col md:flex-row justify-between gap-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Order ID</p>

                    <h3 className="font-bold text-[#244B3C]">
                      {order.orderId}
                    </h3>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Order Date</p>

                    <p className="font-semibold text-[#292D29]">
                      {formatDate(order.orderDate)}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Order Status</p>

                    <span className="inline-block bg-green-100 text-green-800 px-4 py-1 rounded-full text-sm font-semibold">
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Products */}
                <div className="p-6">
                  <h4 className="font-bold text-[#244B3C] mb-5">
                    Ordered Products
                  </h4>

                  <div className="space-y-5">
                    {order.products.map((item) => (
                      <div key={item.id} className="flex items-center gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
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
                            Artist: {item.artist}
                          </p>
                        </div>

                        <p className="font-bold text-[#244B3C]">
                          ₹
                          {(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                    ))}
                  </div>

                  <hr className="my-6 border-gray-200" />

                  {/* Order Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-bold text-[#244B3C] mb-3">
                        Delivery Address
                      </h4>

                      <p className="text-gray-600 text-sm leading-relaxed">
                        {order.customer.fullName}
                        <br />
                        {order.customer.address}
                        <br />
                        {order.customer.city}, {order.customer.state}
                        <br />
                        PIN: {order.customer.pincode}
                        <br />
                        Phone: {order.customer.phone}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-[#244B3C] mb-3">
                        Payment Summary
                      </h4>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Subtotal</span>

                          <span>₹{order.subtotal.toLocaleString("en-IN")}</span>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-gray-500">Delivery</span>

                          <span>₹{order.deliveryCharge}</span>
                        </div>

                        <div className="flex justify-between font-bold text-lg text-[#244B3C] pt-3 border-t">
                          <span>Total</span>

                          <span>₹{order.total.toLocaleString("en-IN")}</span>
                        </div>

                        <p className="text-gray-500 pt-2">
                          Payment:{" "}
                          {order.paymentMethod === "COD"
                            ? "Cash on Delivery"
                            : "UPI (Demo)"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default MyOrders;
