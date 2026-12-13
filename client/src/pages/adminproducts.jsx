import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AdminProducts() {
  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("stitchora-artist-products") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [message, setMessage] = useState("");

  // Save product changes to localStorage
  useEffect(() => {
    localStorage.setItem(
      "stitchora-artist-products",
      JSON.stringify(products)
    );
  }, [products]);

  // Show notification
  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  // Activate or deactivate product
  const toggleStatus = (id) => {
    setProducts((previousProducts) =>
      previousProducts.map((product) => {
        if (product.id !== id) return product;

        const currentStatus = product.status || "Active";

        if (currentStatus === "Out of Stock") {
          showMessage("This product cannot be activated because stock is zero.");
          return product;
        }

        const newStatus =
          currentStatus === "Active" ? "Inactive" : "Active";

        showMessage(`Product ${newStatus.toLowerCase()} successfully!`);

        return {
          ...product,
          status: newStatus,
        };
      })
    );
  };

  // Delete product
  const deleteProduct = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    setProducts((previousProducts) =>
      previousProducts.filter((product) => product.id !== id)
    );

    setSelectedProduct(null);
    showMessage("Product deleted successfully!");
  };

  // Search and filter products
  const filteredProducts = products.filter((product) => {
    const productName = (product.name || "").toLowerCase();
    const artistName = (
      product.artistName ||
      product.artist ||
      "Artist"
    ).toLowerCase();
    const category = product.category || "Other";
    const status = product.status || "Active";

    const matchesSearch =
      productName.includes(search.toLowerCase()) ||
      artistName.includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || status === statusFilter;

    const matchesCategory =
      categoryFilter === "All" || category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Product statistics
  const totalProducts = products.length;

  const activeProducts = products.filter(
    (product) => (product.status || "Active") === "Active"
  ).length;

  const inactiveProducts = products.filter(
    (product) => product.status === "Inactive"
  ).length;

  const outOfStockProducts = products.filter(
    (product) =>
      product.status === "Out of Stock" ||
      Number(product.stock) === 0
  ).length;

  // Get unique categories
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category || "Other")),
  ];

  const getStatusStyle = (status) => {
    if (status === "Active") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Inactive") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] px-4 py-10 sm:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <Link
              to="/admin-dashboard"
              className="mb-3 inline-block text-sm font-medium text-[#C47B5A] hover:underline"
            >
              ← Back to Admin Dashboard
            </Link>

            <h1 className="text-3xl font-bold text-[#244B3C]">
              Product Management
            </h1>

            <p className="mt-2 text-gray-600">
              Manage products listed by Stitchora artists.
            </p>
          </div>

          <div className="rounded-xl bg-white px-5 py-3 shadow-sm">
            <p className="text-sm text-gray-500">Total Products</p>
            <p className="text-2xl font-bold text-[#244B3C]">
              {totalProducts}
            </p>
          </div>

        </div>

        {/* Notification */}
        {message && (
          <div className="mb-6 rounded-lg bg-green-100 px-4 py-3 text-green-800">
            {message}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Products</p>
            <h2 className="mt-2 text-3xl font-bold text-[#244B3C]">
              {totalProducts}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Active Products</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {activeProducts}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Inactive Products</p>
            <h2 className="mt-2 text-3xl font-bold text-red-500">
              {inactiveProducts}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Out of Stock</p>
            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {outOfStockProducts}
            </h2>
          </div>

        </div>

        {/* Search and Filters */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            <input
              type="text"
              placeholder="Search product or artist..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            />

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All Categories" : category}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>

          </div>

        </div>

        {/* Products */}
        <div className="rounded-xl bg-white p-5 shadow-sm">

          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#244B3C]">
              All Artist Products
            </h2>

            <span className="text-sm text-gray-500">
              {filteredProducts.length} products found
            </span>
          </div>

          {filteredProducts.length === 0 ? (

            <div className="py-16 text-center">
              <p className="text-lg font-semibold text-gray-600">
                No products found.
              </p>

              <p className="mt-2 text-sm text-gray-400">
                Products added by artists will appear here.
              </p>
            </div>

          ) : (

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {filteredProducts.map((product) => {

                const status = product.status || "Active";

                return (
                  <div
                    key={product.id}
                    className="overflow-hidden rounded-xl border border-gray-200 transition hover:shadow-md"
                  >

                    {/* Product Image */}
                    <div className="h-52 bg-[#F8F5EF]">

                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-gray-400">
                          No Product Image
                        </div>
                      )}

                    </div>

                    {/* Product Information */}
                    <div className="p-5">

                      <div className="mb-3 flex items-start justify-between gap-2">

                        <h3 className="font-bold text-[#292D29]">
                          {product.name}
                        </h3>

                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(status)}`}
                        >
                          {status}
                        </span>

                      </div>

                      <p className="text-sm text-gray-500">
                        Category: {product.category || "Other"}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Artist: {product.artistName || product.artist || "Artist"}
                      </p>

                      <div className="mt-4 flex items-center justify-between">

                        <p className="text-lg font-bold text-[#244B3C]">
                          ₹{Number(product.price || 0).toLocaleString("en-IN")}
                        </p>

                        <p className="text-sm text-gray-500">
                          Stock: {product.stock ?? 0}
                        </p>

                      </div>

                      {/* Actions */}
                      <div className="mt-5 flex gap-2">

                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="flex-1 rounded-lg border border-[#244B3C] py-2 text-sm font-semibold text-[#244B3C] hover:bg-[#244B3C] hover:text-white"
                        >
                          View
                        </button>

                        <button
                          onClick={() => toggleStatus(product.id)}
                          disabled={
                            status === "Out of Stock" ||
                            Number(product.stock) === 0
                          }
                          className={`flex-1 rounded-lg py-2 text-sm font-semibold text-white ${
                            status === "Active"
                              ? "bg-yellow-600 hover:bg-yellow-700"
                              : "bg-green-700 hover:bg-green-800"
                          } disabled:cursor-not-allowed disabled:bg-gray-400`}
                        >
                          {status === "Active" ? "Deactivate" : "Activate"}
                        </button>

                      </div>

                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="mt-3 w-full rounded-lg border border-red-200 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                      >
                        Delete Product
                      </button>

                    </div>

                  </div>
                );
              })}

            </div>

          )}

        </div>

      </div>

      {/* Product Details Modal */}
      {selectedProduct && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6">

            <div className="mb-5 flex items-center justify-between">

              <h2 className="text-xl font-bold text-[#244B3C]">
                Product Details
              </h2>

              <button
                onClick={() => setSelectedProduct(null)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>

            </div>

            {selectedProduct.image && (
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="mb-5 h-56 w-full rounded-xl object-cover"
              />
            )}

            <h3 className="text-xl font-bold text-[#292D29]">
              {selectedProduct.name}
            </h3>

            <p className="mt-2 text-gray-600">
              {selectedProduct.description || "No description available."}
            </p>

            <div className="mt-5 space-y-3 text-sm text-gray-600">

              <p>
                <strong>Category:</strong> {selectedProduct.category || "Other"}
              </p>

              <p>
                <strong>Artist:</strong>{" "}
                {selectedProduct.artistName || selectedProduct.artist || "Artist"}
              </p>

              <p>
                <strong>Price:</strong> ₹{selectedProduct.price}
              </p>

              <p>
                <strong>Stock:</strong> {selectedProduct.stock ?? 0}
              </p>

              <p>
                <strong>Status:</strong> {selectedProduct.status || "Active"}
              </p>

            </div>

            <button
              onClick={() => setSelectedProduct(null)}
              className="mt-6 w-full rounded-lg bg-[#244B3C] py-3 font-semibold text-white hover:bg-[#19382D]"
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminProducts;