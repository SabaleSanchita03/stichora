import { useState } from "react";
import { Link } from "react-router-dom";

function MyRequests() {
  // Retrieve saved requests from localStorage
  const [requests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stitchora-requests") || "[]");
    } catch (error) {
      console.error("Unable to load requests:", error);
      return [];
    }
  });

  // Status badge styling
  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";

      case "Accepted":
        return "bg-blue-100 text-blue-800";

      case "In Progress":
        return "bg-purple-100 text-purple-800";

      case "Completed":
        return "bg-green-100 text-green-800";

      case "Rejected":
        return "bg-red-100 text-red-800";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Format request date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] py-12 px-4">
      {/* Heading */}
      <div className="max-w-6xl mx-auto mb-10">
        <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-2">
          Your Creative Journey
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-3">
          My Transformation Requests
        </h1>

        <p className="text-gray-600">
          Keep track of your clothing transformation requests and follow their
          progress.
        </p>
      </div>

      {/* Request Summary */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-500 text-sm">Total Requests</p>
          <h2 className="text-3xl font-bold text-[#244B3C] mt-2">
            {requests.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-500 text-sm">Pending Requests</p>
          <h2 className="text-3xl font-bold text-yellow-600 mt-2">
            {requests.filter((request) => request.status === "Pending").length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-500 text-sm">Completed Requests</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {
              requests.filter((request) => request.status === "Completed")
                .length
            }
          </h2>
        </div>
      </div>

      {/* Requests List */}
      <div className="max-w-6xl mx-auto">
        {requests.length === 0 ? (
          // Empty State
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
            <div className="text-6xl mb-5">🧵</div>

            <h2 className="text-2xl font-bold text-[#244B3C] mb-3">
              No Transformation Requests Yet
            </h2>

            <p className="text-gray-500 mb-6">
              You haven't submitted any clothing transformation requests. Start
              your sustainable fashion journey today!
            </p>

            <Link
              to="/custom-request"
              className="inline-block bg-[#244B3C] text-white px-7 py-3 rounded-lg font-semibold hover:bg-[#1A392D] transition"
            >
              Create Your First Request
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {requests.map((request) => (
              <div
                key={request.id}
                className="bg-white rounded-2xl shadow-sm p-6 md:p-8"
              >
                {/* Request Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Request ID</p>

                    <h2 className="text-lg font-bold text-[#244B3C]">
                      {request.id}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      Submitted on {formatDate(request.requestDate)}
                    </p>
                  </div>

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold w-fit ${getStatusStyle(request.status)}`}
                  >
                    {request.status}
                  </span>
                </div>

                <hr className="border-gray-200 mb-6" />

                {/* Request Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-[#244B3C] mb-4">
                      Transformation Details
                    </h3>

                    <div className="space-y-3 text-sm">
                      <p>
                        <span className="text-gray-500">Clothing Type:</span>{" "}
                        <span className="font-medium">
                          {request.clothingType}
                        </span>
                      </p>

                      <p>
                        <span className="text-gray-500">Transformation:</span>{" "}
                        <span className="font-medium">
                          {request.transformation}
                        </span>
                      </p>

                      <p>
                        <span className="text-gray-500">Expected Budget:</span>{" "}
                        <span className="font-medium">{request.budget}</span>
                      </p>

                      <p>
                        <span className="text-gray-500">Preferred Artist:</span>{" "}
                        <span className="font-medium">
                          {request.preferredArtist}
                        </span>
                      </p>

                      <p>
                        <span className="text-gray-500">Delivery:</span>{" "}
                        <span className="font-medium">
                          {request.deliveryPreference}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="font-semibold text-[#244B3C] mb-4">
                      Your Creative Idea
                    </h3>

                    <p className="text-sm text-gray-600 leading-relaxed">
                      {request.description}
                    </p>
                  </div>
                </div>

                {/* Uploaded Images */}
                <div className="mt-6">
                  <h3 className="font-semibold text-[#244B3C] mb-3">
                    Uploaded Clothing Images
                  </h3>

                  {request.images?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {request.images.map((image, index) => (
                        <span
                          key={index}
                          className="bg-[#F8F5EF] text-gray-700 px-4 py-2 rounded-lg text-sm"
                        >
                          🖼️ {image}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">
                      No images available.
                    </p>
                  )}
                </div>

                {/* Status Information */}
                <div className="mt-6 bg-[#F8F5EF] rounded-xl p-4">
                  <h3 className="font-semibold text-[#244B3C] mb-2">
                    Request Status
                  </h3>

                  <p className="text-sm text-gray-600">
                    {request.status === "Pending" &&
                      "Your request has been submitted and is waiting for an artist to review it."}

                    {request.status === "Accepted" &&
                      "An artist has accepted your request. The next step is to finalise the quotation."}

                    {request.status === "In Progress" &&
                      "Your transformation is currently being worked on."}

                    {request.status === "Completed" &&
                      "Your clothing transformation is complete!"}

                    {request.status === "Rejected" &&
                      "This request was not accepted. You can submit another request."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Create Another Request */}
        {requests.length > 0 && (
          <div className="text-center mt-10">
            <Link
              to="/custom-request"
              className="inline-block bg-[#244B3C] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#1A392D] transition"
            >
              + Create Another Request
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyRequests;
