import { useState } from "react";
import { Link } from "react-router-dom";

const orderStatuses = [
  "Order Placed",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

function ArtistOrders() {
  // Load customer orders from localStorage
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("stitchora-orders") || "[]"
      );
    } catch (error) {
      console.error("Unable to load orders:", error);
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const [message, setMessage] = useState("");

  // Update order status
  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.orderId === orderId
        ? {
            ...order,
            status: newStatus,
            updatedAt: new Date().toISOString(),
          }
        : order
    );

    try {
      localStorage.setItem(
        "stitchora-orders",
        JSON.stringify(updatedOrders)
      );

      setOrders(updatedOrders);
      setMessage(`Order status updated to ${newStatus}.`);
    } catch (error) {
      console.error("Unable to update order:", error);
      setMessage("Unable to update order. Please try again.");
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Status badge colours
  const getStatusStyle = (status) => {
    const styles = {
      "Order Placed": "bg-yellow-100 text-yellow-800",
      Confirmed: "bg-blue-100 text-blue-800",
      Processing: "bg-purple-100 text-purple-800",
      Shipped: "bg-indigo-100 text-indigo-800",
      Delivered: "bg-green-100 text-green-800",
      Cancelled: "bg-red-100 text-red-800",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  // Search and filter orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer?.email?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || order.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  // Dashboard statistics
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Order Placed"
  ).length;

  const processingOrders = orders.filter(
    (order) =>
      order.status === "Processing" ||
      order.status === "Confirmed"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  return (
    <div className="min-h-screen bg-[#F8F5EF] py-12 px-4">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-10">

          <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
            Manage Your Business
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-3">
            Orders Management
          </h1>

          <p className="text-gray-600">
            Track customer orders, manage deliveries and keep your
            customers updated.
          </p>

        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3 mb-8">

          <Link
            to="/artist-dashboard"
            className="bg-[#244B3C] text-white px-5 py-3 rounded-lg hover:bg-[#1A392D] transition"
          >
            Artist Dashboard
          </Link>

          <Link
            to="/artist-products"
            className="bg-white text-[#244B3C] px-5 py-3 rounded-lg border border-[#244B3C] hover:bg-gray-50 transition"
          >
            Manage Products
          </Link>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Total Orders</p>
            <h2 className="text-3xl font-bold text-[#244B3C] mt-2">
              {totalOrders}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">New Orders</p>
            <h2 className="text-3xl font-bold text-yellow-600 mt-2">
              {pendingOrders}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Processing Orders</p>
            <h2 className="text-3xl font-bold text-purple-600 mt-2">
              {processingOrders}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Delivered Orders</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {deliveredOrders}
            </h2>
          </div>

        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm p-5 mb-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>
              <label className="block font-semibold text-[#292D29] mb-2">
                Search Orders
              </label>

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by order ID or customer name..."
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#244B3C]"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#292D29] mb-2">
                Filter by Status
              </label>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3"
              >
                <option value="All">All Orders</option>

                {orderStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}

              </select>
            </div>

          </div>

        </div>

        {/* Success Message */}
        {message && (
          <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-6 flex justify-between items-center">
            {message}

            <button
              onClick={() => setMessage("")}
              className="font-bold"
            >
              ×
            </button>
          </div>
        )}

        {/* Orders List */}
        <div className="mb-6">

          <h2 className="text-2xl font-bold text-[#244B3C]">
            Customer Orders
          </h2>

          <p className="text-gray-500 mt-2">
            Showing {filteredOrders.length} of {totalOrders} orders.
          </p>

        </div>

        {filteredOrders.length === 0 ? (

          <div className="bg-white rounded-2xl p-10 text-center shadow-sm">

            <div className="text-6xl mb-4">📦</div>

            <h3 className="text-xl font-bold text-[#244B3C] mb-3">
              No Orders Found
            </h3>

            <p className="text-gray-500">
              No orders match your search or filter.
            </p>

          </div>

        ) : (

          <div className="space-y-6">

            {filteredOrders.map((order) => (

              <div
                key={order.orderId}
                className="bg-white rounded-2xl shadow-sm p-6 md:p-8"
              >

                {/* Order Header */}
                <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

                  <div>

                    <p className="text-sm text-gray-500">
                      Order ID
                    </p>

                    <h3 className="text-lg font-bold text-[#244B3C]">
                      {order.orderId}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Ordered on {formatDate(order.orderDate)}
                    </p>

                  </div>

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold w-fit h-fit ${getStatusStyle(order.status)}`}
                  >
                    {order.status}
                  </span>

                </div>

                <hr className="border-gray-200 mb-6" />

                {/* Customer Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

                  <div>

                    <h4 className="font-bold text-[#244B3C] mb-4">
                      Customer Information
                    </h4>

                    <div className="space-y-2 text-sm text-gray-600">

                      <p>
                        <strong>Name:</strong>{" "}
                        {order.customer?.fullName || "Not available"}
                      </p>

                      <p>
                        <strong>Email:</strong>{" "}
                        {order.customer?.email || "Not available"}
                      </p>

                      <p>
                        <strong>Phone:</strong>{" "}
                        {order.customer?.phone || "Not available"}
                      </p>

                    </div>

                  </div>

                  <div>

                    <h4 className="font-bold text-[#244B3C] mb-4">
                      Delivery Address
                    </h4>

                    <div className="text-sm text-gray-600 space-y-1">

                      <p>{order.customer?.address || "Not available"}</p>

                      <p>
                        {order.customer?.city || ""},{" "}
                        {order.customer?.state || ""}
                      </p>

                      <p>
                        PIN: {order.customer?.pincode || "Not available"}
                      </p>

                    </div>

                  </div>

                </div>

                <hr className="border-gray-200 mb-6" />

                {/* Product Information */}
                <div className="mb-6">

                  <h4 className="font-bold text-[#244B3C] mb-4">
                    Ordered Products
                  </h4>

                  <div className="space-y-4">

                    {order.products?.map((product, index) => (

                      <div
                        key={`${order.orderId}-${product.id || index}`}
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-[#F8F5EF] p-4 rounded-xl"
                      >

                        {product.image && (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                        )}

                        <div className="flex-1">

                          <h5 className="font-semibold text-[#244B3C]">
                            {product.name}
                          </h5>

                          <p className="text-sm text-gray-500">
                            Artist: {product.artist || "Not specified"}
                          </p>

                          <p className="text-sm text-gray-500">
                            Quantity: {product.quantity}
                          </p>

                        </div>

                        <p className="font-bold text-[#C47B5A]">
                          ₹{product.price * product.quantity}
                        </p>

                      </div>

                    ))}

                  </div>

                </div>

                {/* Payment Information */}
                <div className="bg-[#F8F5EF] rounded-xl p-5 mb-6">

                  <h4 className="font-bold text-[#244B3C] mb-3">
                    Payment Information
                  </h4>

                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">
                      Payment Method
                    </span>

                    <span className="font-medium">
                      {order.paymentMethod}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">
                      Subtotal
                    </span>

                    <span>₹{order.subtotal}</span>
                  </div>

                  <div className="flex justify-between text-sm mb-3">
                    <span className="text-gray-600">
                      Delivery Charge
                    </span>

                    <span>₹{order.deliveryCharge}</span>
                  </div>

                  <hr className="border-gray-300 mb-3" />

                  <div className="flex justify-between font-bold text-[#244B3C]">
                    <span>Total Amount</span>

                    <span>₹{order.total}</span>
                  </div>

                </div>

                {/* Update Status */}
                <div>

                  <label
                    htmlFor={`status-${order.orderId}`}
                    className="block font-semibold text-[#244B3C] mb-3"
                  >
                    Update Order Status
                  </label>

                  <div className="flex flex-col sm:flex-row gap-3">

                    <select
                      id={`status-${order.orderId}`}
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order.orderId, e.target.value)
                      }
                      className="flex-1 border border-gray-300 rounded-lg p-3"
                    >

                      {orderStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}

                    </select>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default ArtistOrders;