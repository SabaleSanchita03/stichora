import { useState } from "react";
import { Link } from "react-router-dom";

function ArtistEarnings() {
  const [orders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stitchora-orders") || "[]");
    } catch (error) {
      console.error("Unable to load orders:", error);
      return [];
    }
  });

  // Calculate delivered orders
  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered",
  );

  // Calculate active orders
  const activeOrders = orders.filter((order) =>
    ["Order Placed", "Confirmed", "Processing", "Shipped"].includes(
      order.status,
    ),
  );

  // Calculate delivered sales
  const totalSales = deliveredOrders.reduce(
    (total, order) => total + Number(order.subtotal || 0),
    0,
  );

  // Calculate pending order value
  const pendingValue = activeOrders.reduce(
    (total, order) => total + Number(order.subtotal || 0),
    0,
  );

  // Calculate average order value
  const averageOrderValue =
    deliveredOrders.length > 0 ? totalSales / deliveredOrders.length : 0;

  // Get monthly sales for the last 6 months
  const monthlySales = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();

    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    const month = date.toLocaleDateString("en-IN", {
      month: "short",
      year: "numeric",
    });

    const monthSales = deliveredOrders
      .filter((order) => {
        const orderDate = new Date(order.orderDate);

        return (
          orderDate.getMonth() === date.getMonth() &&
          orderDate.getFullYear() === date.getFullYear()
        );
      })
      .reduce((total, order) => total + Number(order.subtotal || 0), 0);

    monthlySales.push({
      month,
      sales: monthSales,
    });
  }

  const highestSales = Math.max(...monthlySales.map((item) => item.sales), 1);

  // Format currency
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  // Format date
  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Status colours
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

  // Support both possible order ID field names
  const getOrderId = (order) => order.id || order.orderId || "N/A";

  return (
    <div className="min-h-screen bg-[#F8F5EF] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-10">
          <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
            Your Business Performance
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-3">
            Earnings & Sales
          </h1>

          <p className="text-gray-600">
            Track your sales, monitor your orders and understand how your
            creative business is growing.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-3 mb-8">
          <Link
            to="/artist-dashboard"
            className="bg-[#244B3C] text-white px-5 py-3 rounded-lg hover:bg-[#1A392D] transition"
          >
            Artist Dashboard
          </Link>

          <Link
            to="/artist-orders"
            className="bg-white text-[#244B3C] border border-[#244B3C] px-5 py-3 rounded-lg hover:bg-gray-50 transition"
          >
            Manage Orders
          </Link>

          <Link
            to="/artist-products"
            className="bg-white text-[#244B3C] border border-[#244B3C] px-5 py-3 rounded-lg hover:bg-gray-50 transition"
          >
            My Products
          </Link>
        </div>

        {/* Earnings Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-500 text-sm">Completed Sales</p>

            <h2 className="text-2xl font-bold text-[#244B3C] mt-3">
              {formatCurrency(totalSales)}
            </h2>

            <p className="text-sm text-green-600 mt-2">From delivered orders</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-500 text-sm">Pending Order Value</p>

            <h2 className="text-2xl font-bold text-yellow-600 mt-3">
              {formatCurrency(pendingValue)}
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Orders not yet delivered
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-500 text-sm">Completed Orders</p>

            <h2 className="text-2xl font-bold text-green-600 mt-3">
              {deliveredOrders.length}
            </h2>

            <p className="text-sm text-gray-500 mt-2">Successfully delivered</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-500 text-sm">Average Order Value</p>

            <h2 className="text-2xl font-bold text-[#C47B5A] mt-3">
              {formatCurrency(averageOrderValue)}
            </h2>

            <p className="text-sm text-gray-500 mt-2">Per delivered order</p>
          </div>
        </div>

        {/* Monthly Sales Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#244B3C]">
              Monthly Sales Overview
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Sales from delivered orders over the last six months.
            </p>
          </div>

          <div className="space-y-6">
            {monthlySales.map((item) => (
              <div key={item.month}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-gray-700">
                    {item.month}
                  </span>

                  <span className="font-semibold text-[#244B3C]">
                    {formatCurrency(item.sales)}
                  </span>
                </div>

                <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-[#244B3C] h-4 rounded-full transition-all duration-500"
                    style={{
                      width: `${(item.sales / highestSales) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {totalSales === 0 && (
            <p className="text-center text-gray-500 mt-6">
              Your sales chart will appear here once you complete your first
              order.
            </p>
          )}
        </div>

        {/* Order Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-bold text-[#244B3C] mb-5">
              Order Summary
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Orders</span>

                <span className="font-semibold">{orders.length}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Active Orders</span>

                <span className="font-semibold text-blue-600">
                  {activeOrders.length}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Delivered Orders</span>

                <span className="font-semibold text-green-600">
                  {deliveredOrders.length}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Cancelled Orders</span>

                <span className="font-semibold text-red-600">
                  {
                    orders.filter((order) => order.status === "Cancelled")
                      .length
                  }
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#244B3C] rounded-xl shadow-sm p-6 text-white">
            <p className="text-sm text-green-100 mb-3">
              Estimated Business Revenue
            </p>

            <h2 className="text-3xl font-bold mb-4">
              {formatCurrency(totalSales)}
            </h2>

            <p className="text-sm text-green-100 leading-relaxed">
              This is the product subtotal from delivered orders. Actual artist
              payouts may differ after marketplace commissions, payment fees,
              refunds and other adjustments.
            </p>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#244B3C]">
                Recent Orders
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Review your latest customer orders.
              </p>
            </div>

            <Link
              to="/artist-orders"
              className="text-[#C47B5A] font-semibold hover:underline"
            >
              View All Orders →
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-10">
              <div className="text-5xl mb-4">📊</div>

              <h3 className="text-lg font-bold text-[#244B3C]">No Sales Yet</h3>

              <p className="text-gray-500 mt-2">
                Your customer orders will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[650px]">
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
                  {[...orders]
                    .sort(
                      (a, b) => new Date(b.orderDate) - new Date(a.orderDate),
                    )
                    .slice(0, 5)
                    .map((order, index) => (
                      <tr
                        key={getOrderId(order) + index}
                        className="border-b last:border-0"
                      >
                        <td className="py-4 pr-4 font-semibold text-[#244B3C]">
                          {getOrderId(order)}
                        </td>

                        <td className="py-4 pr-4 text-gray-600">
                          {order.customer?.fullName || "Customer"}
                        </td>

                        <td className="py-4 pr-4 text-gray-600">
                          {formatDate(order.orderDate)}
                        </td>

                        <td className="py-4 pr-4 font-semibold">
                          {formatCurrency(order.subtotal || 0)}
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

        {/* Note */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 mt-8">
          <h3 className="font-bold text-[#244B3C] mb-2">Important Note</h3>

          <p className="text-sm text-gray-600 leading-relaxed">
            This is currently a frontend demonstration. Earnings are calculated
            using browser-stored orders. Actual payments, artist-specific sales,
            commissions and withdrawals will be implemented when we connect the
            backend and database.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ArtistEarnings;
