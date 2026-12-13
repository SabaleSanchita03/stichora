import { useState } from "react";
import { Link } from "react-router-dom";

function AdminArtists() {
  // Read registered users
  const readStorage = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  };

  // Read artist profiles
  const readArtistProfile = () => {
    try {
      return JSON.parse(
        localStorage.getItem("stitchora-artist-profile") || "null"
      );
    } catch {
      return null;
    }
  };

  const [users] = useState(() => readStorage("stitchora-users"));

  const [savedProfile] = useState(readArtistProfile);

  // Get artists from registered users
  const registeredArtists = users.filter(
    (user) => user.role === "ARTIST"
  );

  // Add the locally saved artist profile if it isn't already listed
  const initialArtists = [...registeredArtists];

  if (
    savedProfile &&
    !initialArtists.some(
      (artist) => artist.email === savedProfile.email
    )
  ) {
    initialArtists.push({
      ...savedProfile,
      role: "ARTIST",
      id: savedProfile.email || "local-artist-profile",
    });
  }

  // Load verification information
  const [verification, setVerification] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("stitchora-artist-verification") || "{}"
      );
    } catch {
      return {};
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [message, setMessage] = useState("");

  // Get unique artist identifier
  const getArtistId = (artist) =>
    String(artist.id || artist.email || artist.name);

  // Get verification status
  const getArtistStatus = (artist) =>
    verification[getArtistId(artist)] || "Pending";

  // Update verification status
  const updateVerification = (artist, newStatus) => {
    const artistId = getArtistId(artist);

    const updatedVerification = {
      ...verification,
      [artistId]: newStatus,
    };

    try {
      localStorage.setItem(
        "stitchora-artist-verification",
        JSON.stringify(updatedVerification)
      );

      setVerification(updatedVerification);

      setSelectedArtist(null);

      setMessage(
        `${artist.name || "Artist"} has been ${newStatus.toLowerCase()}.`
      );
    } catch (error) {
      console.error("Unable to update verification:", error);
      setMessage("Unable to update artist verification.");
    }
  };

  // Search and filter artists
  const filteredArtists = initialArtists.filter((artist) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (artist.name || "").toLowerCase().includes(search) ||
      (artist.email || "").toLowerCase().includes(search) ||
      (artist.location || "").toLowerCase().includes(search) ||
      (artist.specialty || "").toLowerCase().includes(search);

    const matchesStatus =
      selectedStatus === "All" ||
      getArtistStatus(artist) === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  // Statistics
  const totalArtists = initialArtists.length;

  const approvedArtists = initialArtists.filter(
    (artist) => getArtistStatus(artist) === "Approved"
  ).length;

  const pendingArtists = initialArtists.filter(
    (artist) => getArtistStatus(artist) === "Pending"
  ).length;

  const rejectedArtists = initialArtists.filter(
    (artist) => getArtistStatus(artist) === "Rejected"
  ).length;

  // Status badge
  const getStatusStyle = (status) => {
    const styles = {
      Pending: "bg-yellow-100 text-yellow-800",
      Approved: "bg-green-100 text-green-800",
      Rejected: "bg-red-100 text-red-800",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] py-12 px-4">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">

          <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
            Administration
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-3">
            Artist Management
          </h1>

          <p className="text-gray-600">
            Review artist applications and manage marketplace verification.
          </p>

        </div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-3 mb-8">

          <Link
            to="/admin-dashboard"
            className="bg-[#244B3C] text-white px-5 py-3 rounded-lg hover:bg-[#1A392D]"
          >
            Admin Dashboard
          </Link>

        </div>

        {/* Message */}
        {message && (
          <div className="bg-green-100 text-green-800 rounded-lg p-4 mb-6 flex justify-between">

            <span>{message}</span>

            <button
              onClick={() => setMessage("")}
              className="font-bold"
            >
              ×
            </button>

          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-500 text-sm">Total Artists</p>
            <h2 className="text-3xl font-bold text-[#244B3C] mt-3">
              {totalArtists}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-500 text-sm">Pending Verification</p>
            <h2 className="text-3xl font-bold text-yellow-600 mt-3">
              {pendingArtists}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-500 text-sm">Approved Artists</p>
            <h2 className="text-3xl font-bold text-green-600 mt-3">
              {approvedArtists}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-500 text-sm">Rejected Applications</p>
            <h2 className="text-3xl font-bold text-red-600 mt-3">
              {rejectedArtists}
            </h2>
          </div>

        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div>

              <label className="block font-semibold text-[#292D29] mb-2">
                Search Artists
              </label>

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name, email, location or specialty..."
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#244B3C]"
              />

            </div>

            <div>

              <label className="block font-semibold text-[#292D29] mb-2">
                Verification Status
              </label>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3"
              >

                <option value="All">All Artists</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>

              </select>

            </div>

          </div>

        </div>

        {/* Artist List */}
        <div className="mb-6">

          <h2 className="text-2xl font-bold text-[#244B3C]">
            Registered Artists
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Showing {filteredArtists.length} of {totalArtists} artists.
          </p>

        </div>

        {filteredArtists.length === 0 ? (

          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">

            <div className="text-5xl mb-4">🎨</div>

            <h3 className="text-xl font-bold text-[#244B3C] mb-2">
              No Artists Found
            </h3>

            <p className="text-gray-500">
              Artist registrations will appear here once they are saved.
            </p>

          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {filteredArtists.map((artist) => {

              const artistStatus = getArtistStatus(artist);

              return (

                <div
                  key={getArtistId(artist)}
                  className="bg-white rounded-2xl shadow-sm p-6"
                >

                  <div className="flex justify-between items-start gap-4 mb-5">

                    <div>

                      <h3 className="text-xl font-bold text-[#244B3C]">
                        {artist.name || "Unnamed Artist"}
                      </h3>

                      <p className="text-gray-500 text-sm mt-1">
                        {artist.email || "Email not available"}
                      </p>

                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(artistStatus)}`}
                    >
                      {artistStatus}
                    </span>

                  </div>

                  <div className="space-y-3 text-sm text-gray-600 mb-6">

                    <p>
                      <strong>Phone:</strong>{" "}
                      {artist.phone || "Not available"}
                    </p>

                    <p>
                      <strong>Location:</strong>{" "}
                      {artist.location || "Not available"}
                    </p>

                    <p>
                      <strong>Specialisation:</strong>{" "}
                      {artist.specialty || "Not specified"}
                    </p>

                    <p>
                      <strong>Experience:</strong>{" "}
                      {artist.experience || "Not specified"}
                    </p>

                  </div>

                  <div className="flex flex-wrap gap-3">

                    <button
                      onClick={() => setSelectedArtist(artist)}
                      className="bg-[#F8F5EF] text-[#244B3C] border border-[#244B3C] px-4 py-2 rounded-lg hover:bg-gray-100"
                    >
                      View Details
                    </button>

                    <button
                      onClick={() =>
                        updateVerification(artist, "Approved")
                      }
                      disabled={artistStatus === "Approved"}
                      className="bg-[#244B3C] text-white px-4 py-2 rounded-lg hover:bg-[#1A392D] disabled:opacity-40"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() =>
                        updateVerification(artist, "Rejected")
                      }
                      disabled={artistStatus === "Rejected"}
                      className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 disabled:opacity-40"
                    >
                      Reject
                    </button>

                  </div>

                </div>

              );

            })}

          </div>

        )}

        {/* Artist Details Modal */}
        {selectedArtist && (

          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8">

              <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold text-[#244B3C]">
                  Artist Details
                </h2>

                <button
                  onClick={() => setSelectedArtist(null)}
                  className="text-2xl text-gray-500 hover:text-red-600"
                >
                  ×
                </button>

              </div>

              <div className="space-y-4 text-gray-600">

                <p>
                  <strong>Name:</strong>{" "}
                  {selectedArtist.name || "Not available"}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {selectedArtist.email || "Not available"}
                </p>

                <p>
                  <strong>Phone:</strong>{" "}
                  {selectedArtist.phone || "Not available"}
                </p>

                <p>
                  <strong>Location:</strong>{" "}
                  {selectedArtist.location || "Not available"}
                </p>

                <p>
                  <strong>Specialisation:</strong>{" "}
                  {selectedArtist.specialty || "Not available"}
                </p>

                <p>
                  <strong>Experience:</strong>{" "}
                  {selectedArtist.experience || "Not available"}
                </p>

                <p>
                  <strong>Skills:</strong>{" "}
                  {selectedArtist.skills || "Not available"}
                </p>

                <p>
                  <strong>Services:</strong>{" "}
                  {selectedArtist.services || "Not available"}
                </p>

                <p>
                  <strong>Description:</strong>{" "}
                  {selectedArtist.description || "No description provided."}
                </p>

                <p>
                  <strong>Verification:</strong>{" "}
                  {getArtistStatus(selectedArtist)}
                </p>

              </div>

              <div className="flex flex-wrap gap-3 mt-8">

                <button
                  onClick={() =>
                    updateVerification(selectedArtist, "Approved")
                  }
                  className="bg-[#244B3C] text-white px-5 py-3 rounded-lg"
                >
                  Approve Artist
                </button>

                <button
                  onClick={() =>
                    updateVerification(selectedArtist, "Rejected")
                  }
                  className="bg-red-100 text-red-700 px-5 py-3 rounded-lg"
                >
                  Reject Artist
                </button>

              </div>

            </div>

          </div>

        )}

        {/* Information */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 mt-10">

          <h3 className="font-bold text-[#244B3C] mb-2">
            Important Development Note
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed">
            This is a frontend demonstration. Artist verification
            information is stored in localStorage. Registration must
            save artist accounts to the stitchora-users key for them
            to appear here. Later, we'll implement secure administrator
            permissions and persistent verification in MongoDB.
          </p>

        </div>

      </div>

    </div>
  );
}

export default AdminArtists;