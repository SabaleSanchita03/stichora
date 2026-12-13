import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AdminOrders() {
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stitchora-orders") || "[]");
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [message, setMessage] = useState("");

  const statuses = [
    "Order Placed",
    "Confirmed",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  // Save order changes
  useEffect(() => {
    localStorage.setItem("stitchora-orders", JSON.stringify(orders));
  }, [orders]);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  // Update order status
  const updateStatus = (orderId, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) => {
        const id = order.id || order.orderId;

        if (String(id) === String(orderId)) {
          return { ...order, status: newStatus };
        }

        return order;
      }),
    );

    setSelectedOrder((previousOrder) =>
      previousOrder &&
      String(previousOrder.id || previousOrder.orderId) === String(orderId)
        ? { ...previousOrder, status: newStatus }
        : previousOrder,
    );

    showMessage("Order status updated successfully!");
  };

  // Search and filter
  const filteredOrders = orders.filter((order) => {
    const orderId = String(order.id || order.orderId || "").toLowerCase();
    const customerName = (order.customer?.fullName || "").toLowerCase();
    const email = (order.customer?.email || "").toLowerCase();
    const status = order.status || "Order Placed";

    const searchText = search.toLowerCase();

    const matchesSearch =
      orderId.includes(searchText) ||
      customerName.includes(searchText) ||
      email.includes(searchText);

    const matchesStatus = statusFilter === "All" || status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Statistics
  const totalOrders = orders.length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered",
  ).length;

  const pendingOrders = orders.filter(
    (order) => !["Delivered", "Cancelled"].includes(order.status),
  ).length;

  const cancelledOrders = orders.filter(
    (order) => order.status === "Cancelled",
  ).length;

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + Number(order.total || 0), 0);

  const getStatusStyle = (status) => {
    const styles = {
      "Order Placed": "bg-blue-100 text-blue-700",
      Confirmed: "bg-purple-100 text-purple-700",
      Processing: "bg-yellow-100 text-yellow-700",
      Shipped: "bg-indigo-100 text-indigo-700",
      Delivered: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/admin-dashboard"
            className="mb-3 inline-block text-sm font-medium text-[#C47B5A] hover:underline"
          >
            ← Back to Admin Dashboard
          </Link>

          <h1 className="text-3xl font-bold text-[#244B3C]">
            Order Management
          </h1>

          <p className="mt-2 text-gray-600">
            View customer orders and manage their delivery status.
          </p>
        </div>

        {/* Notification */}
        {message && (
          <div className="mb-6 rounded-lg bg-green-100 px-4 py-3 text-green-800">
            {message}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Orders</p>
            <h2 className="mt-2 text-3xl font-bold text-[#244B3C]">
              {totalOrders}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Pending Orders</p>
            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {pendingOrders}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Delivered</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {deliveredOrders}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Cancelled</p>
            <h2 className="mt-2 text-3xl font-bold text-red-500">
              {cancelledOrders}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Order Value</p>
            <h2 className="mt-2 text-2xl font-bold text-[#244B3C]">
              ₹{totalRevenue.toLocaleString("en-IN")}
            </h2>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              type="text"
              placeholder="Search by order ID, customer or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            >
              <option value="All">All Order Status</option>

              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <div className="border-b p-5">
            <h2 className="text-xl font-bold text-[#244B3C]">
              All Customer Orders
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredOrders.length} orders found
            </p>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="py-16 text-center">
              <h3 className="text-lg font-semibold text-gray-600">
                No orders found.
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Customer orders will appear here after checkout.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#F8F5EF] text-sm text-gray-600">
                  <tr>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Payment</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOrders.map((order) => {
                    const orderId = order.id || order.orderId;
                    const status = order.status || "Order Placed";

                    return (
                      <tr
                        key={orderId}
                        className="border-t text-sm hover:bg-gray-50"
                      >
                        <td className="p-4 font-semibold text-[#244B3C]">
                          {orderId}
                        </td>

                        <td className="p-4">
                          <p className="font-medium text-gray-800">
                            {order.customer?.fullName || "Customer"}
                          </p>
                          <p className="text-xs text-gray-500">
                            {order.customer?.email || ""}
                          </p>
                        </td>

                        <td className="p-4 text-gray-600">
                          {order.orderDate
                            ? new Date(order.orderDate).toLocaleDateString(
                                "en-IN",
                              )
                            : "—"}
                        </td>

                        <td className="p-4 font-semibold">
                          ₹{Number(order.total || 0).toLocaleString("en-IN")}
                        </td>

                        <td className="p-4 text-gray-600">
                          {order.paymentMethod || "—"}
                        </td>

                        <td className="p-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(status)}`}
                          >
                            {status}
                          </span>
                        </td>

                        <td className="p-4">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="font-semibold text-[#C47B5A] hover:underline"
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Manage Order Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#244B3C]">Manage Order</h2>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>
            </div>

            <p className="mb-4 text-sm text-gray-500">
              Order ID:{" "}
              <strong className="text-[#244B3C]">
                {selectedOrder.id || selectedOrder.orderId}
              </strong>
            </p>

            {/* Customer Details */}
            <div className="mb-5 rounded-lg bg-[#F8F5EF] p-4">
              <h3 className="mb-3 font-semibold text-[#244B3C]">
                Customer Details
              </h3>

              <p>{selectedOrder.customer?.fullName || "Customer"}</p>

              <p className="mt-1 text-sm text-gray-600">
                {selectedOrder.customer?.email || ""}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                {selectedOrder.customer?.phone || ""}
              </p>

              <p className="mt-2 text-sm text-gray-600">
                {selectedOrder.customer?.address || ""}
                {selectedOrder.customer?.city
                  ? `, ${selectedOrder.customer.city}`
                  : ""}
                {selectedOrder.customer?.state
                  ? `, ${selectedOrder.customer.state}`
                  : ""}
                {selectedOrder.customer?.pincode
                  ? ` - ${selectedOrder.customer.pincode}`
                  : ""}
              </p>
            </div>

            {/* Product Details */}
            <div className="mb-5">
              <h3 className="mb-3 font-semibold text-[#244B3C]">
                Ordered Products
              </h3>

              {(selectedOrder.products || []).map((product, index) => (
                <div
                  key={product.id || index}
                  className="flex justify-between border-b py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-gray-800">{product.name}</p>
                    <p className="text-gray-500">
                      Quantity: {product.quantity}
                    </p>
                  </div>

                  <p className="font-semibold">
                    ₹
                    {(
                      Number(product.price || 0) * Number(product.quantity || 1)
                    ).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            {/* Payment Details */}
            <div className="mb-5 rounded-lg border p-4">
              <div className="flex justify-between py-1 text-sm">
                <span>Subtotal</span>
                <span>
                  ₹{Number(selectedOrder.subtotal || 0).toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between py-1 text-sm">
                <span>Delivery Charge</span>
                <span>
                  ₹
                  {Number(selectedOrder.deliveryCharge || 0).toLocaleString(
                    "en-IN",
                  )}
                </span>
              </div>

              <div className="mt-2 flex justify-between border-t pt-3 font-bold text-[#244B3C]">
                <span>Total</span>
                <span>
                  ₹{Number(selectedOrder.total || 0).toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* Update Status */}
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Update Order Status
            </label>

            <select
              value={selectedOrder.status || "Order Placed"}
              onChange={(e) =>
                updateStatus(
                  selectedOrder.id || selectedOrder.orderId,
                  e.target.value,
                )
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <button
              onClick={() => setSelectedOrder(null)}
              className="mt-5 w-full rounded-lg bg-[#244B3C] py-3 font-semibold text-white hover:bg-[#19382D]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
