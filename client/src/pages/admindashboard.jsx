import { useState } from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
  // Read saved data safely
  const readStorage = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  };

  const [orders, setOrders] = useState(() =>
    readStorage("stitchora-orders")
  );

  const [reviews] = useState(() =>
    readStorage("stitchora-reviews")
  );

  const [artistProducts] = useState(() =>
    readStorage("stitchora-artist-products")
  );

  const [artistProfile] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("stitchora-artist-profile") || "null"
      );
    } catch {
      return null;
    }
  });

  const [users] = useState(() =>
    readStorage("stitchora-users")
  );

  // Calculate statistics
  const totalOrders = orders.length;

  const totalCustomers = users.filter(
    (user) => user.role === "CUSTOMER"
  ).length;

  const totalArtists = users.filter(
    (user) => user.role === "ARTIST"
  ).length;

  const totalProducts = artistProducts.length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  );

  const pendingOrders = orders.filter(
    (order) => order.status === "Order Placed"
  );

  const totalRevenue = deliveredOrders.reduce(
    (total, order) => total + Number(order.subtotal || 0),
    0
  );

  // Update order status
  const updateOrderStatus = (orderId, status) => {
    const updatedOrders = orders.map((order) =>
      (order.id || order.orderId) === orderId
        ? { ...order, status }
        : order
    );

    localStorage.setItem(
      "stitchora-orders",
      JSON.stringify(updatedOrders)
    );

    setOrders(updatedOrders);
  };

  // Format currency
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  // Format date
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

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

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.orderDate) - new Date(a.orderDate)
    )
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-[#F8F5EF]">

      {/* Admin Header */}
      <div className="bg-[#244B3C] text-white py-10 px-4">

        <div className="max-w-7xl mx-auto">

          <p className="text-green-200 uppercase tracking-widest text-sm mb-3">
            Stitchora Administration
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Admin Dashboard
          </h1>

          <p className="text-green-100">
            Manage your marketplace and monitor its overall performance.
          </p>

        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Dashboard Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500 text-sm">Total Customers</p>
            <h2 className="text-3xl font-bold text-[#244B3C] mt-3">
              {totalCustomers}
            </h2>
            <p className="text-sm text-gray-400 mt-2">
              Registered customers
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500 text-sm">Total Artists</p>
            <h2 className="text-3xl font-bold text-[#244B3C] mt-3">
              {totalArtists}
            </h2>
            <p className="text-sm text-gray-400 mt-2">
              Registered artists
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500 text-sm">Total Products</p>
            <h2 className="text-3xl font-bold text-[#C47B5A] mt-3">
              {totalProducts}
            </h2>
            <p className="text-sm text-gray-400 mt-2">
              Artist-listed products
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500 text-sm">Total Orders</p>
            <h2 className="text-3xl font-bold text-[#244B3C] mt-3">
              {totalOrders}
            </h2>
            <p className="text-sm text-gray-400 mt-2">
              All customer orders
            </p>
          </div>

        </div>

        {/* Revenue and Order Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

          <div className="bg-white rounded-xl shadow-sm p-7">

            <p className="text-gray-500 text-sm">
              Completed Order Value
            </p>

            <h2 className="text-3xl font-bold text-[#244B3C] mt-3">
              {formatCurrency(totalRevenue)}
            </h2>

            <p className="text-sm text-gray-500 mt-3">
              Product subtotal from delivered orders.
            </p>

          </div>

          <div className="bg-white rounded-xl shadow-sm p-7">

            <p className="text-gray-500 text-sm">
              Pending Orders
            </p>

            <h2 className="text-3xl font-bold text-yellow-600 mt-3">
              {pendingOrders.length}
            </h2>

            <p className="text-sm text-gray-500 mt-3">
              Orders awaiting confirmation.
            </p>

          </div>

        </div>

        {/* Management Sections */}
        <div className="mb-10">

          <h2 className="text-2xl font-bold text-[#244B3C] mb-6">
            Marketplace Management
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {/* Artist Management */}
            <div className="bg-white rounded-xl p-6 shadow-sm">

              <div className="text-3xl mb-4">🎨</div>

              <h3 className="font-bold text-xl text-[#244B3C]">
                Artist Management
              </h3>

              <p className="text-gray-500 text-sm mt-2 mb-5">
                Review artist information and manage artist profiles.
              </p>

              <Link
                to="/admin-artists"
                className="text-[#C47B5A] font-semibold hover:underline"
              >
                Manage Artists →
              </Link>

            </div>

            {/* Product Management */}
            <div className="bg-white rounded-xl p-6 shadow-sm">

              <div className="text-3xl mb-4">🛍️</div>

              <h3 className="font-bold text-xl text-[#244B3C]">
                Product Management
              </h3>

              <p className="text-gray-500 text-sm mt-2 mb-5">
                Monitor products listed by artists.
              </p>

              <Link
                to="/admin-products"
                className="text-[#C47B5A] font-semibold hover:underline"
              >
                Manage Products →
              </Link>

            </div>

            {/* Order Management */}
            <div className="bg-white rounded-xl p-6 shadow-sm">

              <div className="text-3xl mb-4">📦</div>

              <h3 className="font-bold text-xl text-[#244B3C]">
                Order Management
              </h3>

              <p className="text-gray-500 text-sm mt-2 mb-5">
                Monitor customer orders and delivery progress.
              </p>

              <Link
                to="/admin-orders"
                className="text-[#C47B5A] font-semibold hover:underline"
              >
                Manage Orders →
              </Link>

            </div>

            {/* Customer Management */}
            <div className="bg-white rounded-xl p-6 shadow-sm">

              <div className="text-3xl mb-4">👥</div>

              <h3 className="font-bold text-xl text-[#244B3C]">
                Customer Management
              </h3>

              <p className="text-gray-500 text-sm mt-2 mb-5">
                View customer information and marketplace activity.
              </p>

              <Link
                to="/admin-customers"
                className="text-[#C47B5A] font-semibold hover:underline"
              >
                Manage Customers →
              </Link>

            </div>

            {/* Reviews Management */}
            <div className="bg-white rounded-xl p-6 shadow-sm">

              <div className="text-3xl mb-4">⭐</div>

              <h3 className="font-bold text-xl text-[#244B3C]">
                Reviews Management
              </h3>

              <p className="text-gray-500 text-sm mt-2 mb-5">
                Monitor customer feedback and ratings.
              </p>

              <Link
                to="/admin-reviews"
                className="text-[#C47B5A] font-semibold hover:underline"
              >
                Manage Reviews →
              </Link>

            </div>

            {/* Artist Profile */}
            <div className="bg-white rounded-xl p-6 shadow-sm">

              <div className="text-3xl mb-4">🧵</div>

              <h3 className="font-bold text-xl text-[#244B3C]">
                Artist Profile Preview
              </h3>

              <p className="text-gray-500 text-sm mt-2 mb-5">
                View the artist profile currently saved in this browser.
              </p>

              <span className="text-sm text-gray-500">
                {artistProfile?.name || "No artist profile saved"}
              </span>

            </div>

          </div>

        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-10">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold text-[#244B3C]">
              Recent Orders
            </h2>

            <span className="text-sm text-gray-500">
              Latest 5 orders
            </span>

          </div>

          {recentOrders.length === 0 ? (

            <div className="text-center py-10 text-gray-500">
              No orders available yet.
            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[650px] text-left">

                <thead>
                  <tr className="border-b text-gray-500 text-sm">
                    <th className="py-4 pr-4">Order ID</th>
                    <th className="py-4 pr-4">Customer</th>
                    <th className="py-4 pr-4">Date</th>
                    <th className="py-4 pr-4">Amount</th>
                    <th className="py-4">Status</th>
                  </tr>
                </thead>

                <tbody>

                  {recentOrders.map((order, index) => (

                    <tr
                      key={order.id || order.orderId || index}
                      className="border-b last:border-0"
                    >

                      <td className="py-4 pr-4 font-semibold text-[#244B3C]">
                        {order.id || order.orderId || "N/A"}
                      </td>

                      <td className="py-4 pr-4 text-gray-600">
                        {order.customer?.fullName || "Customer"}
                      </td>

                      <td className="py-4 pr-4 text-gray-600">
                        {formatDate(order.orderDate)}
                      </td>

                      <td className="py-4 pr-4 font-semibold">
                        {formatCurrency(order.total || 0)}
                      </td>

                      <td className="py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(order.status)}`}
                        >
                          {order.status}
                        </span>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

        {/* Recent Reviews */}
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">

          <h2 className="text-2xl font-bold text-[#244B3C] mb-6">
            Recent Customer Reviews
          </h2>

          {reviews.length === 0 ? (

            <p className="text-gray-500 text-center py-8">
              No customer reviews available yet.
            </p>

          ) : (

            <div className="space-y-5">

              {reviews.slice(0, 5).map((review) => (

                <div
                  key={review.id}
                  className="border-b border-gray-100 pb-5 last:border-0"
                >

                  <div className="flex flex-col sm:flex-row justify-between gap-2">

                    <div>

                      <h3 className="font-semibold text-[#244B3C]">
                        {review.productName}
                      </h3>

                      <p className="text-sm text-gray-500">
                        By {review.customerName}
                      </p>

                    </div>

                    <div className="text-yellow-500">
                      {"★".repeat(
                        Math.min(5, Math.max(0, Number(review.rating) || 0))
                      )}
                      {"☆".repeat(
                        5 - Math.min(5, Math.max(0, Number(review.rating) || 0))
                      )}
                    </div>

                  </div>

                  <p className="text-gray-600 text-sm mt-3">
                    {review.comment}
                  </p>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* Notice */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 mt-8">

          <h3 className="font-bold text-[#244B3C] mb-2">
            Development Notice
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed">
            This is currently a frontend demonstration. Registration,
            artist profiles, products, orders and reviews are stored
            locally in the browser. Real administrator permissions,
            account management and database operations will be
            implemented with the backend.
          </p>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;