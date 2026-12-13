import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AdminCustomers() {
  const [customers, setCustomers] = useState(() => {
    try {
      const users = JSON.parse(
        localStorage.getItem("stitchora-users") || "[]"
      );

      return users.filter(
        (user) => user.role?.toUpperCase() === "CUSTOMER"
      );
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [message, setMessage] = useState("");

  // Save updated customer information
  useEffect(() => {
    try {
      const allUsers = JSON.parse(
        localStorage.getItem("stitchora-users") || "[]"
      );

      const updatedUsers = allUsers.map((user) => {
        const updatedCustomer = customers.find(
          (customer) => customer.id === user.id
        );

        return updatedCustomer || user;
      });

      localStorage.setItem(
        "stitchora-users",
        JSON.stringify(updatedUsers)
      );
    } catch (error) {
      console.error("Unable to save customers:", error);
    }
  }, [customers]);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  // Activate or deactivate a customer
  const toggleStatus = (customerId) => {
    setCustomers((previousCustomers) =>
      previousCustomers.map((customer) => {
        if (customer.id !== customerId) return customer;

        const newStatus =
          customer.status === "Inactive" ? "Active" : "Inactive";

        showMessage(`Customer account ${newStatus.toLowerCase()} successfully!`);

        return {
          ...customer,
          status: newStatus,
        };
      })
    );

    setSelectedCustomer((previousCustomer) => {
      if (!previousCustomer || previousCustomer.id !== customerId) {
        return previousCustomer;
      }

      return {
        ...previousCustomer,
        status:
          previousCustomer.status === "Inactive" ? "Active" : "Inactive",
      };
    });
  };

  // Search customers
  const filteredCustomers = customers.filter((customer) => {
    const name = (customer.name || customer.fullName || "").toLowerCase();
    const email = (customer.email || "").toLowerCase();
    const phone = String(customer.phone || "");

    const searchText = search.toLowerCase();

    const matchesSearch =
      name.includes(searchText) ||
      email.includes(searchText) ||
      phone.includes(searchText);

    const status = customer.status || "Active";

    const matchesStatus =
      statusFilter === "All" || status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Statistics
  const totalCustomers = customers.length;

  const activeCustomers = customers.filter(
    (customer) => (customer.status || "Active") === "Active"
  ).length;

  const inactiveCustomers = customers.filter(
    (customer) => customer.status === "Inactive"
  ).length;

  // Status badge styling
  const getStatusStyle = (status) => {
    return status === "Inactive"
      ? "bg-red-100 text-red-700"
      : "bg-green-100 text-green-700";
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
            Customer Management
          </h1>

          <p className="mt-2 text-gray-600">
            View customer information and manage their accounts.
          </p>
        </div>

        {/* Notification */}
        {message && (
          <div className="mb-6 rounded-lg bg-green-100 px-4 py-3 text-green-800">
            {message}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Customers</p>
            <h2 className="mt-2 text-3xl font-bold text-[#244B3C]">
              {totalCustomers}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Active Customers</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {activeCustomers}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Inactive Customers</p>
            <h2 className="mt-2 text-3xl font-bold text-red-500">
              {inactiveCustomers}
            </h2>
          </div>

        </div>

        {/* Search and Filter */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            <input
              type="text"
              placeholder="Search by name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            >
              <option value="All">All Accounts</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

          </div>

        </div>

        {/* Customer Table */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">

          <div className="border-b p-5">
            <h2 className="text-xl font-bold text-[#244B3C]">
              Registered Customers
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredCustomers.length} customers found
            </p>
          </div>

          {filteredCustomers.length === 0 ? (

            <div className="py-16 text-center">
              <h3 className="text-lg font-semibold text-gray-600">
                No customers found.
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Customer accounts will appear here after registration data is saved.
              </p>
            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[750px] text-left">

                <thead className="bg-[#F8F5EF] text-sm text-gray-600">
                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCustomers.map((customer) => {
                    const status = customer.status || "Active";

                    return (
                      <tr
                        key={customer.id || customer.email}
                        className="border-t text-sm hover:bg-gray-50"
                      >

                        <td className="p-4 font-semibold text-gray-800">
                          {customer.name || customer.fullName || "Customer"}
                        </td>

                        <td className="p-4 text-gray-600">
                          {customer.email}
                        </td>

                        <td className="p-4 text-gray-600">
                          {customer.phone || "Not provided"}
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
                            onClick={() => setSelectedCustomer(customer)}
                            className="font-semibold text-[#C47B5A] hover:underline"
                          >
                            View Details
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

      {/* Customer Details Modal */}
      {selectedCustomer && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-lg rounded-2xl bg-white p-6">

            <div className="mb-5 flex items-center justify-between">

              <h2 className="text-xl font-bold text-[#244B3C]">
                Customer Details
              </h2>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>

            </div>

            <div className="space-y-4 text-sm">

              <div>
                <p className="text-gray-500">Full Name</p>
                <p className="font-semibold text-gray-800">
                  {selectedCustomer.name ||
                    selectedCustomer.fullName ||
                    "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Email Address</p>
                <p className="font-semibold text-gray-800">
                  {selectedCustomer.email}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Phone Number</p>
                <p className="font-semibold text-gray-800">
                  {selectedCustomer.phone || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Account Role</p>
                <p className="font-semibold text-gray-800">
                  {selectedCustomer.role}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Account Status</p>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(selectedCustomer.status || "Active")}`}
                >
                  {selectedCustomer.status || "Active"}
                </span>
              </div>

            </div>

            <div className="mt-7 flex gap-3">

              <button
                onClick={() => toggleStatus(selectedCustomer.id)}
                disabled={!selectedCustomer.id}
                className="flex-1 rounded-lg bg-[#244B3C] py-3 font-semibold text-white hover:bg-[#19382D] disabled:bg-gray-400"
              >
                {selectedCustomer.status === "Inactive"
                  ? "Activate Account"
                  : "Deactivate Account"}
              </button>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="flex-1 rounded-lg border border-gray-300 py-3 font-semibold text-gray-700 hover:bg-gray-100"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminCustomers;