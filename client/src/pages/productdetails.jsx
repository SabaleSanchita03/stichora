import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "./shop";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  // Access cart functionality
  const { addToCart } = useCart();

  // Find selected product
  const product = products.find((item) => item.id === Number(id));

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  // Product not found
  if (!product) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] flex flex-col items-center justify-center px-6">
        <h2 className="text-3xl font-bold text-[#244B3C] mb-4">
          Product Not Found
        </h2>

        <p className="text-gray-600 mb-6">
          Sorry, this product is not available.
        </p>

        <Link
          to="/shop"
          className="bg-[#244B3C] text-white px-6 py-3 rounded-lg"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  // Add product to cart
  const handleAddToCart = () => {
    addToCart(product, quantity);
    setMessage(`${product.name} successfully added to your cart!`);
  };

  // Buy Now
  const handleBuyNow = () => {
    addToCart(product, quantity);
    window.location.href = "/cart";
  };

  return (
    <div className="bg-[#F8F5EF] min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="text-sm text-gray-500">
          <Link to="/" className="hover:text-[#C47B5A]">
            Home
          </Link>

          <span className="mx-2">/</span>

          <Link to="/shop" className="hover:text-[#C47B5A]">
            Shop
          </Link>

          <span className="mx-2">/</span>

          <span className="text-[#244B3C] font-medium">{product.name}</span>
        </div>
      </div>

      {/* Product Details */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[450px] md:h-[600px] object-cover"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-4">
              {product.category}
            </p>

            <h1 className="text-3xl md:text-5xl font-bold text-[#244B3C] mb-5">
              {product.name}
            </h1>

            <p className="text-gray-500 mb-5 leading-relaxed">
              {product.description}
            </p>

            {/* Artist */}
            <div className="border-y border-gray-200 py-5 mb-6">
              <p className="text-sm text-gray-500 mb-1">Created By</p>

              <p className="text-lg font-semibold text-[#244B3C]">
                {product.artist}
              </p>
            </div>

            {/* Price */}
            <div className="mb-7">
              <span className="text-3xl font-bold text-[#244B3C]">
                ₹{product.price.toLocaleString("en-IN")}
              </span>

              <p className="text-sm text-gray-500 mt-2">
                Inclusive of applicable taxes.
              </p>
            </div>

            {/* Product Information */}
            <div className="space-y-4 mb-8">
              <div className="flex justify-between border-b border-gray-200 pb-3">
                <span className="text-gray-500">Category</span>
                <span className="font-medium text-[#292D29]">
                  {product.category}
                </span>
              </div>

              <div className="flex justify-between border-b border-gray-200 pb-3">
                <span className="text-gray-500">Artist</span>
                <span className="font-medium text-[#292D29]">
                  {product.artist}
                </span>
              </div>

              <div className="flex justify-between border-b border-gray-200 pb-3">
                <span className="text-gray-500">Product Type</span>
                <span className="font-medium text-[#292D29]">
                  Upcycled / Handmade
                </span>
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-7">
              <label className="block font-semibold text-[#244B3C] mb-3">
                Quantity
              </label>

              <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                <button
                  onClick={() => {
                    setQuantity((previous) => Math.max(1, previous - 1));
                    setMessage("");
                  }}
                  className="px-5 py-3 text-xl hover:bg-gray-100"
                >
                  -
                </button>

                <span className="px-5 font-semibold">{quantity}</span>

                <button
                  onClick={() => {
                    setQuantity((previous) => previous + 1);
                    setMessage("");
                  }}
                  className="px-5 py-3 text-xl hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total Price */}
            <div className="mb-7">
              <p className="text-gray-500 text-sm">Total Price</p>

              <p className="text-2xl font-bold text-[#244B3C]">
                ₹{(product.price * quantity).toLocaleString("en-IN")}
              </p>
            </div>

            {/* Success Message */}
            {message && (
              <div className="bg-[#E9EDE6] text-[#244B3C] p-4 rounded-lg mb-5 text-sm">
                ✓ {message}
                <Link to="/cart" className="block font-bold underline mt-2">
                  View Cart
                </Link>
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#244B3C] text-white py-4 rounded-lg font-semibold hover:bg-[#C47B5A] transition"
              >
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 border-2 border-[#244B3C] text-[#244B3C] py-4 rounded-lg font-semibold hover:bg-[#244B3C] hover:text-white transition"
              >
                Buy Now
              </button>
            </div>

            <p className="text-sm text-gray-400 mt-6 text-center">
              Every purchase supports creative and sustainable fashion.
            </p>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-[#244B3C] mb-6">
            About This Creation
          </h2>

          <p className="text-gray-600 leading-8">
            {product.description} This creation represents the beauty of reusing
            existing fabrics and turning them into something useful and
            meaningful.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            Each handmade creation has its own character. By choosing upcycled
            products, you support independent artists and encourage more
            conscious fashion choices.
          </p>
        </div>
      </section>

      {/* Back to Shop */}
      <section className="text-center py-12">
        <Link
          to="/shop"
          className="text-[#C47B5A] font-semibold hover:underline"
        >
          ← Continue Exploring Products
        </Link>
      </section>
    </div>
  );
}

export default ProductDetails;
