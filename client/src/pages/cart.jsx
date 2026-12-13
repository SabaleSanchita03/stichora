import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalItems, totalPrice } =
    useCart();

  const deliveryCharge = totalPrice > 0 ? 50 : 0;
  const finalTotal = totalPrice + deliveryCharge;

  return (
    <div className="min-h-screen bg-[#F8F5EF]">
      {/* Hero */}
      <section className="bg-[#244B3C] text-white py-14 px-6 text-center">
        <p className="text-[#A8B5A0] uppercase tracking-[4px] text-sm mb-3">
          Your Shopping Bag
        </p>

        <h1 className="text-4xl md:text-5xl font-bold">My Cart</h1>

        <p className="text-gray-200 mt-4">
          Review your selected sustainable creations.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="bg-white rounded-2xl shadow-sm text-center py-20 px-6">
            <span className="text-7xl block mb-6">🛍️</span>

            <h2 className="text-3xl font-bold text-[#244B3C] mb-4">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 mb-8">
              Looks like you haven't added anything to your cart yet. Explore
              our beautiful sustainable collection!
            </p>

            <Link
              to="/shop"
              className="inline-block bg-[#244B3C] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#C47B5A] transition"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Cart Products */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-[#244B3C]">
                  Shopping Items
                </h2>

                <p className="text-gray-500">{totalItems} items</p>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-sm p-5 flex flex-col sm:flex-row gap-6"
                >
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-36 h-40 object-cover rounded-lg"
                  />

                  {/* Product Information */}
                  <div className="flex-1">
                    <p className="text-xs text-[#C47B5A] uppercase font-semibold mb-2">
                      {item.category}
                    </p>

                    <h3 className="text-lg font-bold text-[#244B3C] mb-2">
                      {item.name}
                    </h3>

                    <p className="text-sm text-gray-500 mb-3">
                      By {item.artist}
                    </p>

                    <p className="text-xl font-bold text-[#244B3C]">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-4 mt-4">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="px-3 py-2 hover:bg-gray-100"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>

                        <span className="px-4 font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="px-3 py-2 hover:bg-gray-100"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm text-red-500 font-semibold hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Subtotal */}
                  <div className="sm:text-right">
                    <p className="text-sm text-gray-500 mb-2">Subtotal</p>

                    <p className="text-lg font-bold text-[#244B3C]">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}

              <Link
                to="/shop"
                className="inline-block text-[#C47B5A] font-semibold hover:underline"
              >
                ← Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-7 sticky top-28">
                <h2 className="text-2xl font-bold text-[#244B3C] mb-7">
                  Order Summary
                </h2>

                <div className="space-y-5">
                  <div className="flex justify-between text-gray-600">
                    <span>Total Items</span>
                    <span>{totalItems}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{totalPrice.toLocaleString("en-IN")}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Charge</span>
                    <span>₹{deliveryCharge}</span>
                  </div>

                  <hr className="border-gray-200" />

                  <div className="flex justify-between text-xl font-bold text-[#244B3C]">
                    <span>Total</span>
                    <span>₹{finalTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>

              <Link
  to="/checkout"
  className="block w-full text-center bg-[#244B3C] text-white py-4 rounded-lg font-semibold hover:bg-[#C47B5A] transition"
>
  Proceed to Checkout
</Link>

                <p className="text-xs text-gray-400 text-center mt-5">
                  Every purchase supports sustainable fashion.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default Cart;
