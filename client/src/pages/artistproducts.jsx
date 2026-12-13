import { useState } from "react";
import { Link } from "react-router-dom";

const emptyProduct = {
  name: "",
  category: "",
  price: "",
  stock: "",
  description: "",
  image: "",
};

function ArtistProducts() {
  // Load saved products
  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("stitchora-artist-products") || "[]",
      );
    } catch {
      return [];
    }
  });

  const [formData, setFormData] = useState(emptyProduct);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Save products to localStorage
  const saveProducts = (updatedProducts) => {
    try {
      localStorage.setItem(
        "stitchora-artist-products",
        JSON.stringify(updatedProducts),
      );

      setProducts(updatedProducts);
      return true;
    } catch (err) {
      console.error("Product saving error:", err);
      setError("Unable to save product. Try using a smaller image.");
      return false;
    }
  };

  // Handle form fields
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle product image
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 500 * 1024) {
      setError("Image size must be smaller than 500 KB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setFormData((previous) => ({
        ...previous,
        image: reader.result,
      }));

      setError("");
    };

    reader.onerror = () => {
      setError("Unable to read the selected image.");
    };

    reader.readAsDataURL(file);
  };

  // Reset form
  const resetForm = () => {
    setFormData(emptyProduct);
    setEditingId(null);

    const fileInput = document.getElementById("product-image");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  // Add or update product
  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (
      !formData.name.trim() ||
      !formData.category ||
      !formData.price ||
      !formData.stock ||
      !formData.description.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (Number(formData.price) <= 0) {
      setError("Product price must be greater than zero.");
      return;
    }

    if (
      Number(formData.stock) < 0 ||
      !Number.isInteger(Number(formData.stock))
    ) {
      setError("Please enter a valid stock quantity.");
      return;
    }

    if (!formData.image) {
      setError("Please upload a product image.");
      return;
    }

    if (editingId) {
      const updatedProducts = products.map((product) =>
        product.id === editingId
          ? {
              ...product,
              ...formData,
              price: Number(formData.price),
              stock: Number(formData.stock),
              updatedAt: new Date().toISOString(),
            }
          : product,
      );

      if (saveProducts(updatedProducts)) {
        setMessage("Product updated successfully!");
        resetForm();
      }
    } else {
      const newProduct = {
        id: `PROD-${Date.now()}`,
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        status: Number(formData.stock) > 0 ? "Active" : "Out of Stock",
        createdAt: new Date().toISOString(),
      };

      if (saveProducts([newProduct, ...products])) {
        setMessage("Product added successfully!");
        resetForm();
      }
    }
  };

  // Edit product
  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      description: product.description,
      image: product.image,
    });

    setEditingId(product.id);
    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete product
  const handleDelete = (productId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) return;

    const updatedProducts = products.filter(
      (product) => product.id !== productId,
    );

    if (saveProducts(updatedProducts)) {
      setMessage("Product deleted successfully!");

      if (editingId === productId) {
        resetForm();
      }
    }
  };

  // Toggle product availability
  const toggleAvailability = (product) => {
    const updatedStatus = product.status === "Active" ? "Inactive" : "Active";

    const updatedProducts = products.map((item) =>
      item.id === product.id ? { ...item, status: updatedStatus } : item,
    );

    if (saveProducts(updatedProducts)) {
      setMessage("Product availability updated!");
    }
  };

  // Statistics
  const totalProducts = products.length;

  const activeProducts = products.filter(
    (product) => product.status === "Active",
  ).length;

  const outOfStock = products.filter((product) => product.stock === 0).length;

  return (
    <div className="min-h-screen bg-[#F8F5EF] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-10">
          <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
            Your Creative Store
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-3">
            Manage Your Products
          </h1>

          <p className="text-gray-600">
            Add your handmade creations and showcase them in the Stitchora
            sustainable fashion marketplace.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Total Products</p>
            <h2 className="text-3xl font-bold text-[#244B3C] mt-2">
              {totalProducts}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Active Products</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {activeProducts}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Out of Stock</p>
            <h2 className="text-3xl font-bold text-red-600 mt-2">
              {outOfStock}
            </h2>
          </div>
        </div>

        {/* Add Product Form */}
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-12">
          <h2 className="text-2xl font-bold text-[#244B3C] mb-6">
            {editingId ? "Edit Product" : "Add New Product"}
          </h2>

          {message && (
            <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-5">
              {message}
            </div>
          )}

          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Product Name */}
              <div>
                <label className="block font-semibold mb-2">
                  Product Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Example: Upcycled Saree Dress"
                  className="w-full border border-gray-300 rounded-lg p-3"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block font-semibold mb-2">
                  Product Category *
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg p-3"
                >
                  <option value="">Select category</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Bags">Bags</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Home Decor">Home Decor</option>
                  <option value="Memory Keepsakes">Memory Keepsakes</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block font-semibold mb-2">
                  Product Price (₹) *
                </label>

                <input
                  type="number"
                  name="price"
                  min="1"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  placeholder="Example: 1499"
                  className="w-full border border-gray-300 rounded-lg p-3"
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block font-semibold mb-2">
                  Available Stock *
                </label>

                <input
                  type="number"
                  name="stock"
                  min="0"
                  step="1"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                  placeholder="Example: 10"
                  className="w-full border border-gray-300 rounded-lg p-3"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block font-semibold mb-2">
                Product Description *
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Describe your product, materials used and what makes it special..."
                className="w-full border border-gray-300 rounded-lg p-3"
              />
            </div>

            {/* Image */}
            <div>
              <label className="block font-semibold mb-2">
                Product Image *
              </label>

              <input
                id="product-image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full border border-gray-300 rounded-lg p-3"
              />

              <p className="text-xs text-gray-500 mt-2">
                Maximum image size: 500 KB.
              </p>

              {formData.image && (
                <div className="mt-4">
                  <img
                    src={formData.image}
                    alt="Product preview"
                    className="w-40 h-40 object-cover rounded-xl"
                  />
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="bg-[#244B3C] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#1A392D] transition"
              >
                {editingId ? "Update Product" : "Add Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="border border-gray-300 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50"
                >
                  Cancel Editing
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Product Listings */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#244B3C]">
              Your Product Listings
            </h2>

            <p className="text-gray-500 mt-2">
              Manage all your marketplace products here.
            </p>
          </div>

          {products.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
              <div className="text-6xl mb-4">🛍️</div>

              <h3 className="text-xl font-bold text-[#244B3C] mb-3">
                No Products Added Yet
              </h3>

              <p className="text-gray-500">
                Add your first handmade creation using the form above.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover"
                  />

                  <div className="p-5">
                    <div className="flex justify-between items-center gap-2 mb-3">
                      <span className="text-xs bg-[#F8F5EF] text-[#244B3C] px-3 py-1 rounded-full">
                        {product.category}
                      </span>

                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          product.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {product.status}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#244B3C] mb-2">
                      {product.name}
                    </h3>

                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex justify-between items-center mb-5">
                      <span className="text-xl font-bold text-[#C47B5A]">
                        ₹{product.price}
                      </span>

                      <span className="text-sm text-gray-500">
                        Stock: {product.stock}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="flex-1 bg-[#244B3C] text-white py-2 rounded-lg text-sm hover:bg-[#1A392D]"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => toggleAvailability(product)}
                        className="flex-1 border border-[#244B3C] text-[#244B3C] py-2 rounded-lg text-sm hover:bg-gray-50"
                      >
                        {product.status === "Active"
                          ? "Deactivate"
                          : "Activate"}
                      </button>

                      <button
                        onClick={() => handleDelete(product.id)}
                        className="w-full border border-red-200 text-red-600 py-2 rounded-lg text-sm hover:bg-red-50"
                      >
                        Delete Product
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Back to Dashboard */}
        <div className="text-center mt-12">
          <Link
            to="/artist-dashboard"
            className="text-[#C47B5A] font-semibold hover:underline"
          >
            ← Back to Artist Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ArtistProducts;
