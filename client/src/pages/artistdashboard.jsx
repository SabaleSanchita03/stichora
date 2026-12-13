import { useState } from "react";
import { Link } from "react-router-dom";

function ArtistDashboard() {
  // Load customer transformation requests
  const [requests, setRequests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stitchora-requests") || "[]");
    } catch (error) {
      console.error("Unable to load requests:", error);
      return [];
    }
  });

  const [quotations, setQuotations] = useState({});

  // Calculate dashboard statistics
  const totalRequests = requests.length;

  const pendingRequests = requests.filter(
    (request) => request.status === "Pending",
  ).length;

  const acceptedRequests = requests.filter(
    (request) => request.status === "Accepted",
  ).length;

  const completedRequests = requests.filter(
    (request) => request.status === "Completed",
  ).length;

  // Update request status
  const updateRequestStatus = (requestId, newStatus) => {
    const updatedRequests = requests.map((request) =>
      request.id === requestId ? { ...request, status: newStatus } : request,
    );

    setRequests(updatedRequests);

    localStorage.setItem("stitchora-requests", JSON.stringify(updatedRequests));
  };

  // Handle quotation input
  const handleQuotationChange = (requestId, value) => {
    setQuotations((previous) => ({
      ...previous,
      [requestId]: value,
    }));
  };

  // Submit quotation
  const submitQuotation = (requestId) => {
    const amount = Number(quotations[requestId]);

    if (!amount || amount <= 0) {
      alert("Please enter a valid quotation amount.");
      return;
    }

    const updatedRequests = requests.map((request) =>
      request.id === requestId
        ? {
            ...request,
            quotation: amount,
            status: "Accepted",
          }
        : request,
    );

    setRequests(updatedRequests);

    localStorage.setItem("stitchora-requests", JSON.stringify(updatedRequests));

    alert("Quotation submitted successfully!");

    setQuotations((previous) => ({
      ...previous,
      [requestId]: "",
    }));
  };

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Heading */}
        <div className="mb-10">
          <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-2">
            Artist Workspace
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-3">
            Artist Dashboard
          </h1>

          <p className="text-gray-600">
            Manage customer requests, provide quotations and bring creative
            ideas to life.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3 mb-8">
          <Link
            to="/shop"
            className="bg-[#244B3C] text-white px-5 py-3 rounded-lg hover:bg-[#1A392D] transition"
          >
            Explore Marketplace
          </Link>

          <Link
            to="/artists"
            className="bg-white text-[#244B3C] px-5 py-3 rounded-lg border border-[#244B3C] hover:bg-gray-50 transition"
          >
            View Artist Profiles
          </Link>

          <Link
            to="/artist-profile-management"
            className="bg-white text-[#244B3C] px-5 py-3 rounded-lg border border-[#244B3C] hover:bg-gray-50 transition"
          >
            Manage My Profile
          </Link>

          <Link
            to="/artist-products"
            className="bg-white text-[#244B3C] px-5 py-3 rounded-lg border border-[#244B3C] hover:bg-gray-50 transition"
          >
            Manage Products
          </Link>
          <Link
            to="/artist-orders"
            className="bg-white text-[#244B3C] px-5 py-3 rounded-lg border border-[#244B3C] hover:bg-gray-50 transition"
          >
            Manage Orders
          </Link>

          <Link
            to="/artist-earnings"
            className="bg-white text-[#244B3C] px-5 py-3 rounded-lg border border-[#244B3C] hover:bg-gray-50 transition"
          >
            View Earnings
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Total Requests</p>
            <h2 className="text-3xl font-bold text-[#244B3C] mt-2">
              {totalRequests}
            </h2>
            <p className="text-sm text-gray-400 mt-2">All customer requests</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Pending Requests</p>
            <h2 className="text-3xl font-bold text-yellow-600 mt-2">
              {pendingRequests}
            </h2>
            <p className="text-sm text-gray-400 mt-2">Waiting for review</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Accepted Requests</p>
            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              {acceptedRequests}
            </h2>
            <p className="text-sm text-gray-400 mt-2">Projects accepted</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">Completed Projects</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {completedRequests}
            </h2>
            <p className="text-sm text-gray-400 mt-2">Successfully completed</p>
          </div>
        </div>

        {/* Customer Requests */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#244B3C] mb-2">
            Customer Transformation Requests
          </h2>

          <p className="text-gray-500">
            Review customer ideas and send your quotations.
          </p>
        </div>

        {requests.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
            <div className="text-6xl mb-4">🧵</div>

            <h3 className="text-xl font-bold text-[#244B3C] mb-3">
              No Customer Requests Yet
            </h3>

            <p className="text-gray-500">
              New customer transformation requests will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {requests.map((request) => (
              <div
                key={request.id}
                className="bg-white rounded-2xl shadow-sm p-6 md:p-8"
              >
                {/* Request Header */}
                <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-500">Request ID</p>

                    <h3 className="text-lg font-bold text-[#244B3C]">
                      {request.id}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Submitted on {formatDate(request.requestDate)}
                    </p>
                  </div>

                  <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold w-fit h-fit">
                    {request.status}
                  </span>
                </div>

                <hr className="mb-6 border-gray-200" />

                {/* Request Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-[#244B3C] mb-4">
                      Customer Requirements
                    </h4>

                    <div className="space-y-3 text-sm">
                      <p>
                        <span className="text-gray-500">Clothing:</span>{" "}
                        <strong>{request.clothingType}</strong>
                      </p>

                      <p>
                        <span className="text-gray-500">Transformation:</span>{" "}
                        <strong>{request.transformation}</strong>
                      </p>

                      <p>
                        <span className="text-gray-500">Budget:</span>{" "}
                        <strong>{request.budget}</strong>
                      </p>

                      <p>
                        <span className="text-gray-500">Preferred Artist:</span>{" "}
                        <strong>{request.preferredArtist}</strong>
                      </p>

                      <p>
                        <span className="text-gray-500">Delivery:</span>{" "}
                        <strong>{request.deliveryPreference}</strong>
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#244B3C] mb-4">
                      Customer's Idea
                    </h4>

                    <p className="text-sm text-gray-600 leading-relaxed">
                      {request.description}
                    </p>
                  </div>
                </div>

                {/* Uploaded Image Names */}
                <div className="mt-6">
                  <h4 className="font-semibold text-[#244B3C] mb-3">
                    Uploaded Clothing Images
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {request.images?.map((image, index) => (
                      <span
                        key={index}
                        className="bg-[#F8F5EF] px-4 py-2 rounded-lg text-sm text-gray-600"
                      >
                        🖼️ {image}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quotation */}
                {request.status === "Pending" && (
                  <div className="mt-7 bg-[#F8F5EF] p-5 rounded-xl">
                    <h4 className="font-semibold text-[#244B3C] mb-3">
                      Send Your Quotation
                    </h4>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex-1">
                        <label
                          htmlFor={`quotation-${request.id}`}
                          className="block text-sm text-gray-600 mb-2"
                        >
                          Enter your estimated price (₹)
                        </label>

                        <input
                          id={`quotation-${request.id}`}
                          type="number"
                          min="1"
                          value={quotations[request.id] || ""}
                          onChange={(e) =>
                            handleQuotationChange(request.id, e.target.value)
                          }
                          placeholder="Example: 1500"
                          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#244B3C]"
                        />
                      </div>

                      <button
                        onClick={() => submitQuotation(request.id)}
                        className="bg-[#244B3C] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1A392D] transition sm:self-end"
                      >
                        Submit Quotation
                      </button>
                    </div>

                    <button
                      onClick={() =>
                        updateRequestStatus(request.id, "Rejected")
                      }
                      className="text-red-600 text-sm font-semibold mt-4 hover:underline"
                    >
                      Reject Request
                    </button>
                  </div>
                )}

                {/* Accepted Request */}
                {request.status === "Accepted" && (
                  <div className="mt-6 bg-blue-50 p-5 rounded-xl">
                    <h4 className="font-semibold text-blue-800 mb-2">
                      Request Accepted
                    </h4>

                    <p className="text-sm text-blue-700 mb-4">
                      Quotation: ₹{request.quotation || "Not specified"}
                    </p>

                    <button
                      onClick={() =>
                        updateRequestStatus(request.id, "In Progress")
                      }
                      className="bg-[#244B3C] text-white px-5 py-2 rounded-lg text-sm hover:bg-[#1A392D]"
                    >
                      Start Project
                    </button>
                  </div>
                )}

                {/* In Progress */}
                {request.status === "In Progress" && (
                  <div className="mt-6 bg-purple-50 p-5 rounded-xl">
                    <h4 className="font-semibold text-purple-800 mb-2">
                      Project In Progress
                    </h4>

                    <p className="text-sm text-purple-700 mb-4">
                      You are currently working on this transformation.
                    </p>

                    <button
                      onClick={() =>
                        updateRequestStatus(request.id, "Completed")
                      }
                      className="bg-green-700 text-white px-5 py-2 rounded-lg text-sm hover:bg-green-800"
                    >
                      Mark as Completed
                    </button>
                  </div>
                )}

                {/* Completed */}
                {request.status === "Completed" && (
                  <div className="mt-6 bg-green-50 p-4 rounded-xl">
                    <p className="text-green-800 font-semibold">
                      ✓ Transformation Completed
                    </p>
                  </div>
                )}

                {/* Rejected */}
                {request.status === "Rejected" && (
                  <div className="mt-6 bg-red-50 p-4 rounded-xl">
                    <p className="text-red-700 font-semibold">
                      This request has been rejected.
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ArtistDashboard;
