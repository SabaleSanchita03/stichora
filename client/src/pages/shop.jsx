import { useState } from "react";
import { Link } from "react-router-dom";

// Product Images
import sareeDress from "../assets/product6.jpg";
import fabricTote from "../assets/product9.jpg";
import cushion from "../assets/product4.jpg";
import denimBag from "../assets/product7.jpg";
import earrings from "../assets/product10.jpg";
import blanket from "../assets/product3.jpg";
import homeDecor from "../assets/product1.jpg";
import denimJacket from "../assets/product2.jpg";

// Product Data
export const products = [
  {
    id: 1,
    name: "Upcycled Saree Dress",
    category: "Clothing",
    price: 1499,
    image: sareeDress,
    artist: "Ananya Creations",
    description:
      "A beautiful contemporary dress crafted from traditional saree fabric.",
  },
  {
    id: 2,
    name: "Denim Bag",
    category: "Bags",
    price: 799,
    image: fabricTote,
    artist: "Thread Tales",
    description:
      "A stylish everyday bag created using creatively repurposed fabric.",
  },
  {
    id: 3,
    name: "Traditional Fabric Cushion",
    category: "Home Decor",
    price: 599,
    image: cushion,
    artist: "Riya Handmade",
    description:
      "Add warmth to your home with this handcrafted fabric cushion.",
  },
  {
    id: 4,
    name: "Handcrafted Sling Bag",
    category: "Bags",
    price: 999,
    image: denimBag,
    artist: "Thread Tales",
    description:
      "A unique sling bag made with carefully selected upcycled materials.",
  },
  {
    id: 5,
    name: "Handmade Fabric Accessories",
    category: "Accessories",
    price: 399,
    image: earrings,
    artist: "Ananya Creations",
    description:
      "Beautiful handmade accessories designed using leftover fabrics.",
  },
  {
    id: 6,
    name: "Memory Keepsake Blanket",
    category: "Home Decor",
    price: 1299,
    image: blanket,
    artist: "Riya Handmade",
    description:
      "A personalised keepsake blanket made to preserve special memories.",
  },
  {
    id: 7,
    name: "Handcrafted Home Decor",
    category: "Home Decor",
    price: 899,
    image: homeDecor,
    artist: "Thread Tales",
    description:
      "Give your living space a creative touch with sustainable handmade decor.",
  },
  {
    id: 8,
    name: "Upcycled Denim Jacket",
    category: "Clothing",
    price: 1799,
    image: denimJacket,
    artist: "Ananya Creations",
    description:
      "A fashionable denim jacket redesigned with creative upcycling techniques.",
  },
];

function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const categories = ["All", "Clothing", "Bags", "Accessories", "Home Decor"];

  // Filter products
  let filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.artist.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Sort products
  if (sortOrder === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="bg-[#F8F5EF] min-h-screen">
      {/* Shop Hero */}
      <section className="bg-[#244B3C] text-white py-20 px-6 text-center">
        <p className="text-[#A8B5A0] uppercase tracking-[4px] text-sm mb-4">
          Sustainable Fashion Marketplace
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Discover Something <br />
          <span className="text-[#C47B5A]">Beautifully Reimagined.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-[#E5E7E3] leading-relaxed">
          Explore unique creations made from pre-loved fabrics. Every product
          has a story, and every purchase supports sustainable fashion.
        </p>
      </section>

      {/* Shop Content */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Heading */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-[#292D29] mb-3">
            Explore Our Collection
          </h2>

          <p className="text-gray-600">
            Find unique creations handcrafted by talented artists.
          </p>
        </div>

        {/* Search and Sorting */}
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-8">
          <input
            type="text"
            placeholder="Search products or artists..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-1/2 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#244B3C] bg-white"
          />

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#244B3C] bg-white"
          >
            <option value="default">Sort By: Default</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition duration-300 ${
                selectedCategory === category
                  ? "bg-[#244B3C] text-white"
                  : "bg-white text-[#244B3C] border border-[#A8B5A0] hover:bg-[#A8B5A0]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600 text-sm">
            Showing {filteredProducts.length} products
          </p>

          {(search || selectedCategory !== "All") && (
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
                setSortOrder("default");
              }}
              className="text-[#C47B5A] font-semibold text-sm hover:underline"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group"
              >
                {/* Product Image */}
                <Link
                  to={`/product/${product.id}`}
                  className="block h-72 overflow-hidden bg-[#EDEAE3]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </Link>

                {/* Product Details */}
                <div className="p-5">
                  <p className="text-xs text-[#C47B5A] font-semibold uppercase tracking-wider mb-2">
                    {product.category}
                  </p>

                  <h3 className="text-lg font-semibold text-[#292D29] mb-2">
                    {product.name}
                  </h3>

                  <p className="text-sm text-gray-500 mb-4">
                    By {product.artist}
                  </p>

                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-[#244B3C]">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <Link
                      to={`/product/${product.id}`}
                      className="bg-[#244B3C] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#C47B5A] transition"
                    >
                      View Product
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* No Products Found */
          <div className="text-center py-20">
            <h3 className="text-2xl font-semibold text-[#244B3C] mb-3">
              No Products Found
            </h3>

            <p className="text-gray-600 mb-5">
              Try searching with a different name or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="bg-[#244B3C] text-white px-6 py-3 rounded-full hover:bg-[#C47B5A] transition"
            >
              View All Products
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default Shop;
