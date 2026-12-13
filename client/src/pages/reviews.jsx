import { useState } from "react";
import { Link } from "react-router-dom";

function Reviews() {
  const [orders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stitchora-orders") || "[]");
    } catch {
      return [];
    }
  });

  const [reviews, setReviews] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stitchora-reviews") || "[]");
    } catch {
      return [];
    }
  });

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  // Only delivered orders can be reviewed
  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered",
  );

  // Check whether a product has already been reviewed
  const isReviewed = (orderId, productId) => {
    return reviews.some(
      (review) => review.orderId === orderId && review.productId === productId,
    );
  };

  // Submit review
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedOrder || !selectedProduct) {
      setMessage("Please select a product.");
      return;
    }

    if (!comment.trim()) {
      setMessage("Please write your review.");
      return;
    }

    const orderId = selectedOrder.id || selectedOrder.orderId;
    const productId = selectedProduct.id;

    if (isReviewed(orderId, productId)) {
      setMessage("You have already reviewed this product.");
      return;
    }

    const newReview = {
      id: `REV-${Date.now()}`,
      orderId,
      productId,
      productName: selectedProduct.name,
      productImage: selectedProduct.image,
      artist: selectedProduct.artist || "Stitchora Artist",
      customerName: selectedOrder.customer?.fullName || "Customer",
      rating,
      comment: comment.trim(),
      reviewDate: new Date().toISOString(),
    };

    const updatedReviews = [newReview, ...reviews];

    try {
      localStorage.setItem("stitchora-reviews", JSON.stringify(updatedReviews));

      setReviews(updatedReviews);
      setComment("");
      setRating(5);
      setSelectedOrder(null);
      setSelectedProduct(null);
      setMessage("Your review has been submitted successfully!");
    } catch (error) {
      console.error("Unable to save review:", error);
      setMessage("Unable to save your review. Please try again.");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const StarRating = ({ value }) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={
            star <= value ? "text-yellow-500 text-xl" : "text-gray-300 text-xl"
          }
        >
          ★
        </span>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F5EF] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-10">
          <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
            Share Your Experience
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-3">
            Customer Reviews & Ratings
          </h1>

          <p className="text-gray-600">
            Your feedback helps independent artists grow and helps customers
            discover beautiful handmade creations.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-3 mb-8">
          <Link
            to="/customer-dashboard"
            className="bg-[#244B3C] text-white px-5 py-3 rounded-lg hover:bg-[#1A392D]"
          >
            My Dashboard
          </Link>

          <Link
            to="/my-orders"
            className="bg-white border border-[#244B3C] text-[#244B3C] px-5 py-3 rounded-lg"
          >
            My Orders
          </Link>
        </div>

        {/* Message */}
        {message && (
          <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-6">
            {message}
          </div>
        )}

        {/* Write Review */}
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-10">
          <h2 className="text-2xl font-bold text-[#244B3C] mb-2">
            Write a Review
          </h2>

          <p className="text-gray-500 text-sm mb-6">
            You can review products from successfully delivered orders.
          </p>

          {deliveredOrders.length === 0 ? (
            <div className="bg-[#F8F5EF] rounded-xl p-8 text-center">
              <div className="text-5xl mb-4">⭐</div>

              <h3 className="font-bold text-[#244B3C] text-lg">
                No Delivered Orders Yet
              </h3>

              <p className="text-gray-500 mt-2">
                Once your orders are delivered, you can share your experience.
              </p>

              <Link
                to="/shop"
                className="inline-block mt-5 bg-[#244B3C] text-white px-6 py-3 rounded-lg"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Select Order */}
              <div className="mb-6">
                <label className="block font-semibold text-[#292D29] mb-2">
                  Select Delivered Order
                </label>

                <select
                  value={
                    selectedOrder
                      ? selectedOrder.id || selectedOrder.orderId
                      : ""
                  }
                  onChange={(e) => {
                    const order = deliveredOrders.find(
                      (item) => (item.id || item.orderId) === e.target.value,
                    );

                    setSelectedOrder(order || null);
                    setSelectedProduct(null);
                  }}
                  className="w-full border border-gray-300 rounded-lg p-3"
                  required
                >
                  <option value="">Choose an order</option>

                  {deliveredOrders.map((order) => (
                    <option
                      key={order.id || order.orderId}
                      value={order.id || order.orderId}
                    >
                      {order.id || order.orderId}
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Product */}
              {selectedOrder && (
                <div className="mb-6">
                  <label className="block font-semibold text-[#292D29] mb-2">
                    Select Product
                  </label>

                  <select
                    value={selectedProduct?.id || ""}
                    onChange={(e) => {
                      const product = selectedOrder.products.find(
                        (item) => String(item.id) === e.target.value,
                      );

                      setSelectedProduct(product || null);
                    }}
                    className="w-full border border-gray-300 rounded-lg p-3"
                    required
                  >
                    <option value="">Choose a product</option>

                    {selectedOrder.products?.map((product, index) => (
                      <option
                        key={`${product.id}-${index}`}
                        value={product.id}
                        disabled={isReviewed(
                          selectedOrder.id || selectedOrder.orderId,
                          product.id,
                        )}
                      >
                        {product.name}
                        {isReviewed(
                          selectedOrder.id || selectedOrder.orderId,
                          product.id,
                        )
                          ? " (Already Reviewed)"
                          : ""}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Rating */}
              {selectedProduct && (
                <>
                  <div className="mb-6">
                    <label className="block font-semibold text-[#292D29] mb-3">
                      Your Rating
                    </label>

                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className={`text-4xl transition ${
                            star <= rating ? "text-yellow-500" : "text-gray-300"
                          }`}
                          aria-label={`Rate ${star} out of 5`}
                        >
                          ★
                        </button>
                      ))}
                    </div>

                    <p className="text-sm text-gray-500 mt-2">
                      {rating} out of 5 stars
                    </p>
                  </div>

                  {/* Comment */}
                  <div className="mb-6">
                    <label className="block font-semibold text-[#292D29] mb-2">
                      Write Your Review
                    </label>

                    <textarea
                      rows="5"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your experience with this product and artist..."
                      maxLength={500}
                      required
                      className="w-full border border-gray-300 rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-[#244B3C]"
                    />

                    <p className="text-xs text-gray-500 text-right mt-1">
                      {comment.length}/500 characters
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="bg-[#244B3C] text-white px-8 py-3 rounded-lg hover:bg-[#1A392D] transition"
                  >
                    Submit Review
                  </button>
                </>
              )}
            </form>
          )}
        </div>

        {/* Previous Reviews */}
        <div>
          <h2 className="text-2xl font-bold text-[#244B3C] mb-6">
            Your Previous Reviews
          </h2>

          {reviews.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center">
              <p className="text-gray-500">
                You haven't written any reviews yet.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-xl shadow-sm p-6"
                >
                  <div className="flex flex-col sm:flex-row gap-5">
                    {review.productImage && (
                      <img
                        src={review.productImage}
                        alt={review.productName}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                    )}

                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-[#244B3C] text-lg">
                            {review.productName}
                          </h3>

                          <p className="text-sm text-gray-500">
                            Artist: {review.artist}
                          </p>
                        </div>

                        <span className="text-xs text-gray-500">
                          {formatDate(review.reviewDate)}
                        </span>
                      </div>

                      <div className="my-3">
                        <StarRating value={review.rating} />
                      </div>

                      <p className="text-gray-600 leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reviews;
