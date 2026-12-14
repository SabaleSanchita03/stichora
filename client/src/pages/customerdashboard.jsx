import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function CustomerDashboard() {
  // Customer profile received from MongoDB
  const [customer, setCustomer] = useState(null);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Temporary order data from localStorage
  const [orders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stitchora-orders") || "[]");
    } catch {
      return [];
    }
  });

  // Fetch customer profile from backend
  useEffect(() => {
    const fetchCustomerProfile = async () => {
      try {
        const token =
          localStorage.getItem("stitchora-token") ||
          sessionStorage.getItem("stitchora-token");

        if (!token) {
          setError("Please log in to view your profile.");
          return;
        }

        const response = await API.get("/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setCustomer(response.data.user);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Unable to load your profile. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCustomerProfile();
  }, []);

  // Customer information
  const customerName = customer?.name || "Customer";

  // Order calculations
  const totalSpent = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0,
  );

  const recentOrders = orders.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F8F5EF]">
      {/* Dashboard Header */}
      <section className="bg-[#244B3C] text-white px-6 py-14">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#A8B5A0] uppercase tracking-[3px] text-sm mb-3">
            Customer Dashboard
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Hello, {loading ? "..." : customerName.split(" ")[0]}!
          </h1>

          <p className="text-gray-200">
            Welcome to your Stitchora account. Manage your sustainable fashion
            journey here.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Loading and Error Messages */}
        {loading && (
          <div className="bg-white rounded-xl p-5 mb-8 text-center text-gray-500">
            Loading your dashboard...
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-5 mb-8">
            {error}
          </div>
        )}

        {/* Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Total Orders */}
          <div className="bg-white rounded-2xl shadow-sm p-7">
            <div className="text-3xl mb-4">📦</div>

            <p className="text-gray-500 mb-2">Total Orders</p>

            <h2 className="text-3xl font-bold text-[#244B3C]">
              {orders.length}
            </h2>
          </div>

          {/* Total Spending */}
          <div className="bg-white rounded-2xl shadow-sm p-7">
            <div className="text-3xl mb-4">💰</div>

            <p className="text-gray-500 mb-2">Total Spending</p>

            <h2 className="text-3xl font-bold text-[#244B3C]">
              ₹{totalSpent.toLocaleString("en-IN")}
            </h2>
          </div>

          {/* Account Type */}
          <div className="bg-white rounded-2xl shadow-sm p-7">
            <div className="text-3xl mb-4">🌿</div>

            <p className="text-gray-500 mb-2">Account Type</p>

            <h2 className="text-2xl font-bold text-[#244B3C]">Customer</h2>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Orders */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-7">
            <div className="flex justify-between items-center mb-7">
              <h2 className="text-2xl font-bold text-[#244B3C]">
                Recent Orders
              </h2>

              <Link
                to="/my-orders"
                className="text-[#C47B5A] font-semibold hover:underline"
              >
                View All →
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-4">🛍️</div>

                <h3 className="text-lg font-semibold text-[#244B3C] mb-2">
                  No Orders Yet
                </h3>

                <p className="text-gray-500 mb-6">
                  Start exploring beautiful sustainable creations.
                </p>

                <Link
                  to="/shop"
                  className="inline-block bg-[#244B3C] text-white px-6 py-3 rounded-full hover:bg-[#C47B5A] transition"
                >
                  Explore Shop
                </Link>
              </div>
            ) : (
              <div className="space-y-5">
                {recentOrders.map((order) => (
                  <div
                    key={order.orderId}
                    className="border border-gray-100 rounded-xl p-5"
                  >
                    <div className="flex flex-col sm:flex-row justify-between gap-3 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Order ID</p>

                        <p className="font-semibold text-[#244B3C]">
                          {order.orderId}
                        </p>
                      </div>

                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold self-start">
                        {order.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-500">
                        {order.products?.length || 0} product(s)
                      </p>

                      <p className="font-bold text-[#244B3C]">
                        ₹{Number(order.total || 0).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-sm p-7">
            <h2 className="text-2xl font-bold text-[#244B3C] mb-7">
              Quick Actions
            </h2>

            <div className="space-y-4">
              <Link
                to="/shop"
                className="flex items-center gap-4 p-4 rounded-xl bg-[#F8F5EF] hover:bg-[#A8B5A0]/40 transition"
              >
                <span className="text-2xl">🛍️</span>

                <div>
                  <p className="font-semibold text-[#244B3C]">
                    Browse Products
                  </p>

                  <p className="text-xs text-gray-500">
                    Explore handmade creations
                  </p>
                </div>
              </Link>

              <Link
                to="/my-orders"
                className="flex items-center gap-4 p-4 rounded-xl bg-[#F8F5EF] hover:bg-[#A8B5A0]/40 transition"
              >
                <span className="text-2xl">📦</span>

                <div>
                  <p className="font-semibold text-[#244B3C]">My Orders</p>

                  <p className="text-xs text-gray-500">
                    View your purchase history
                  </p>
                </div>
              </Link>

              <Link
                to="/cart"
                className="flex items-center gap-4 p-4 rounded-xl bg-[#F8F5EF] hover:bg-[#A8B5A0]/40 transition"
              >
                <span className="text-2xl">🛒</span>

                <div>
                  <p className="font-semibold text-[#244B3C]">My Cart</p>

                  <p className="text-xs text-gray-500">
                    Review your shopping cart
                  </p>
                </div>
              </Link>

              <Link
                to="/artists"
                className="flex items-center gap-4 p-4 rounded-xl bg-[#F8F5EF] hover:bg-[#A8B5A0]/40 transition"
              >
                <span className="text-2xl">🎨</span>

                <div>
                  <p className="font-semibold text-[#244B3C]">
                    Explore Artists
                  </p>

                  <p className="text-xs text-gray-500">
                    Discover talented creators
                  </p>
                </div>
              </Link>

              <Link
                to="/reviews"
                className="block bg-white border border-[#244B3C] text-[#244B3C] p-4 rounded-xl hover:bg-[#F8F5EF] transition"
              >
                Write a Review →
              </Link>
            </div>
          </div>
        </div>

        {/* Custom Transformation Banner */}
        <section className="mt-12 bg-[#A8B5A0]/40 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl">
            <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
              Give Your Clothes a Second Life
            </p>

            <h2 className="text-3xl font-bold text-[#244B3C] mb-4">
              Have Old Clothes You Don't Wear Anymore?
            </h2>

            <p className="text-gray-700 leading-relaxed mb-7">
              Turn your old sarees, dresses and denim into something beautiful.
              Connect with talented Stitchora artists and transform your
              favourite fabrics into unique creations.
            </p>

            <Link
              to="/custom-request"
              className="inline-block bg-[#244B3C] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#C47B5A] transition"
            >
              Request a Transformation
            </Link>
          </div>
        </section>

        {/* Profile Information */}
        <section className="mt-12 bg-white rounded-2xl shadow-sm p-8">
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-[#244B3C]">
              Profile Information
            </h2>

            <span className="text-sm text-green-700 font-semibold">
              {customer ? "Connected to MongoDB" : "Account Information"}
            </span>
          </div>

          {loading ? (
            <p className="text-gray-500">Loading your profile...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : customer ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Full Name</p>

                <p className="font-semibold text-[#292D29]">{customer.name}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Email Address</p>

                <p className="font-semibold text-[#292D29]">{customer.email}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Phone Number</p>

                <p className="font-semibold text-[#292D29]">
                  {customer.phone || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">City / Location</p>

                <p className="font-semibold text-[#292D29]">
                  {customer.location || "Not available"}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">
              Profile information is currently unavailable.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

export default CustomerDashboard;
