import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AdminReviews() {
  const [reviews, setReviews] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stitchora-reviews") || "[]");
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedReview, setSelectedReview] = useState(null);
  const [message, setMessage] = useState("");

  // Save review changes
  useEffect(() => {
    localStorage.setItem("stitchora-reviews", JSON.stringify(reviews));
  }, [reviews]);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  // Approve or hide a review
  const updateReviewStatus = (reviewId, newStatus) => {
    setReviews((previousReviews) =>
      previousReviews.map((review) =>
        review.id === reviewId ? { ...review, status: newStatus } : review,
      ),
    );

    setSelectedReview((previousReview) =>
      previousReview?.id === reviewId
        ? { ...previousReview, status: newStatus }
        : previousReview,
    );

    showMessage(`Review ${newStatus.toLowerCase()} successfully!`);
  };

  // Delete a review
  const deleteReview = (reviewId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?",
    );

    if (!confirmed) return;

    setReviews((previousReviews) =>
      previousReviews.filter((review) => review.id !== reviewId),
    );

    setSelectedReview(null);
    showMessage("Review deleted successfully!");
  };

  // Search and filter
  const filteredReviews = reviews.filter((review) => {
    const customerName = (
      review.customerName ||
      review.customer ||
      ""
    ).toLowerCase();

    const productName = (review.productName || "").toLowerCase();
    const comment = (review.comment || "").toLowerCase();

    const searchText = search.toLowerCase();

    const matchesSearch =
      customerName.includes(searchText) ||
      productName.includes(searchText) ||
      comment.includes(searchText);

    const matchesRating =
      ratingFilter === "All" || Number(review.rating) === Number(ratingFilter);

    const status = review.status || "Pending";

    const matchesStatus = statusFilter === "All" || status === statusFilter;

    return matchesSearch && matchesRating && matchesStatus;
  });

  // Statistics
  const totalReviews = reviews.length;

  const approvedReviews = reviews.filter(
    (review) => review.status === "Approved",
  ).length;

  const pendingReviews = reviews.filter(
    (review) => !["Approved", "Hidden"].includes(review.status),
  ).length;

  const hiddenReviews = reviews.filter(
    (review) => review.status === "Hidden",
  ).length;

  const averageRating =
    totalReviews > 0
      ? (
          reviews.reduce(
            (total, review) => total + Number(review.rating || 0),
            0,
          ) / totalReviews
        ).toFixed(1)
      : "0.0";

  const getStatusStyle = (status) => {
    const styles = {
      Approved: "bg-green-100 text-green-700",
      Pending: "bg-yellow-100 text-yellow-700",
      Hidden: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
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
            Review Management
          </h1>

          <p className="mt-2 text-gray-600">
            Monitor customer feedback and manage product reviews.
          </p>
        </div>

        {/* Notification */}
        {message && (
          <div className="mb-6 rounded-lg bg-green-100 px-4 py-3 text-green-800">
            {message}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Reviews</p>
            <h2 className="mt-2 text-3xl font-bold text-[#244B3C]">
              {totalReviews}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Approved</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {approvedReviews}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Pending</p>
            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {pendingReviews}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Hidden</p>
            <h2 className="mt-2 text-3xl font-bold text-red-500">
              {hiddenReviews}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Average Rating</p>
            <h2 className="mt-2 text-3xl font-bold text-[#C47B5A]">
              {averageRating} ★
            </h2>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <input
              type="text"
              placeholder="Search customer, product or comment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            />

            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            >
              <option value="All">All Ratings</option>
              {[5, 4, 3, 2, 1].map((rating) => (
                <option key={rating} value={rating}>
                  {rating} Stars
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#244B3C]"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Hidden">Hidden</option>
            </select>
          </div>
        </div>

        {/* Review List */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#244B3C]">
              Customer Reviews
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredReviews.length} reviews found
            </p>
          </div>

          {filteredReviews.length === 0 ? (
            <div className="py-16 text-center">
              <h3 className="text-lg font-semibold text-gray-600">
                No reviews found.
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Customer reviews will appear here after submission.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReviews.map((review) => {
                const status = review.status || "Pending";

                return (
                  <div
                    key={review.id}
                    className="rounded-xl border border-gray-200 p-5"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row">
                      <div className="flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-3">
                          <h3 className="font-bold text-[#244B3C]">
                            {review.customerName ||
                              review.customer ||
                              "Customer"}
                          </h3>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(status)}`}
                          >
                            {status}
                          </span>
                        </div>

                        <p className="text-sm text-gray-500">
                          Product: {review.productName || "Product"}
                        </p>

                        <p className="mt-2 text-lg text-yellow-500">
                          {"★".repeat(
                            Math.min(
                              5,
                              Math.max(0, Number(review.rating) || 0),
                            ),
                          )}
                          {"☆".repeat(
                            5 -
                              Math.min(
                                5,
                                Math.max(0, Number(review.rating) || 0),
                              ),
                          )}
                        </p>

                        <p className="mt-2 text-gray-700">
                          {review.comment || "No comment provided."}
                        </p>

                        <p className="mt-3 text-xs text-gray-400">
                          {review.date
                            ? new Date(review.date).toLocaleDateString("en-IN")
                            : "Date unavailable"}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 sm:flex-col">
                        <button
                          onClick={() => setSelectedReview(review)}
                          className="rounded-lg border border-[#244B3C] px-4 py-2 text-sm font-semibold text-[#244B3C] hover:bg-[#244B3C] hover:text-white"
                        >
                          View
                        </button>

                        {status !== "Approved" && (
                          <button
                            onClick={() =>
                              updateReviewStatus(review.id, "Approved")
                            }
                            className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
                          >
                            Approve
                          </button>
                        )}

                        {status !== "Hidden" && (
                          <button
                            onClick={() =>
                              updateReviewStatus(review.id, "Hidden")
                            }
                            className="rounded-lg bg-yellow-600 px-4 py-2 text-sm font-semibold text-white hover:bg-yellow-700"
                          >
                            Hide
                          </button>
                        )}

                        <button
                          onClick={() => deleteReview(review.id)}
                          className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Review Details Modal */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#244B3C]">
                Review Details
              </h2>

              <button
                onClick={() => setSelectedReview(null)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Customer</p>
                <p className="font-semibold">
                  {selectedReview.customerName ||
                    selectedReview.customer ||
                    "Customer"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Product</p>
                <p className="font-semibold">
                  {selectedReview.productName || "Product"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Rating</p>
                <p className="text-xl text-yellow-500">
                  {"★".repeat(
                    Math.min(
                      5,
                      Math.max(0, Number(selectedReview.rating) || 0),
                    ),
                  )}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Comment</p>
                <p className="text-gray-700">
                  {selectedReview.comment || "No comment provided."}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="font-semibold">
                  {selectedReview.status || "Pending"}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedReview(null)}
              className="mt-7 w-full rounded-lg bg-[#244B3C] py-3 font-semibold text-white hover:bg-[#19382D]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminReviews;
