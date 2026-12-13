import { useState } from "react";
import { Link } from "react-router-dom";

const initialProfile = {
  name: "",
  email: "",
  phone: "",
  location: "",
  experience: "",
  specialty: "",
  skills: "",
  services: "",
  description: "",
  profileImage: "",
  portfolio: [],
};

function ArtistProfileManagement() {
  // Load previously saved artist profile
  const [profile, setProfile] = useState(() => {
    try {
      return {
        ...initialProfile,
        ...JSON.parse(localStorage.getItem("stitchora-artist-profile") || "{}"),
      };
    } catch (error) {
      console.error("Unable to load profile:", error);
      return initialProfile;
    }
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Update form fields
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  // Convert an image into a data URL
  const convertImage = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Image could not be read."));

      reader.readAsDataURL(file);
    });
  };

  // Upload profile photo
  const handleProfileImage = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 500 * 1024) {
      setError("Profile image must be smaller than 500 KB.");
      return;
    }

    try {
      const image = await convertImage(file);

      setProfile((previous) => ({
        ...previous,
        profileImage: image,
      }));

      setError("");
    } catch {
      setError("Unable to upload profile image.");
    }
  };

  // Upload portfolio images
  const handlePortfolioImages = async (e) => {
    const files = Array.from(e.target.files);

    if (files.length === 0) return;

    if (profile.portfolio.length + files.length > 4) {
      setError("You can upload a maximum of 4 portfolio images.");
      e.target.value = "";
      return;
    }

    const invalidFile = files.some((file) => !file.type.startsWith("image/"));

    if (invalidFile) {
      setError("Please select image files only.");
      e.target.value = "";
      return;
    }

    const oversizedFile = files.some((file) => file.size > 500 * 1024);

    if (oversizedFile) {
      setError("Each portfolio image must be smaller than 500 KB.");
      e.target.value = "";
      return;
    }

    try {
      const uploadedImages = await Promise.all(files.map(convertImage));

      setProfile((previous) => ({
        ...previous,
        portfolio: [...previous.portfolio, ...uploadedImages],
      }));

      setError("");
      e.target.value = "";
    } catch {
      setError("Unable to upload portfolio images.");
    }
  };

  // Remove portfolio image
  const removePortfolioImage = (index) => {
    setProfile((previous) => ({
      ...previous,
      portfolio: previous.portfolio.filter(
        (_, imageIndex) => imageIndex !== index,
      ),
    }));
  };

  // Save artist profile
  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      localStorage.setItem("stitchora-artist-profile", JSON.stringify(profile));

      setMessage("Your artist profile has been saved successfully!");
    } catch (error) {
      console.error("Profile saving error:", error);
      setError(
        "Unable to save your profile. Try using smaller images or removing some portfolio images.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
            Showcase Your Creativity
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-4">
            Artist Profile Management
          </h1>

          <p className="text-gray-600 leading-relaxed">
            Tell customers about your creative journey, showcase your skills and
            let your handmade creations speak for themselves.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
          {message && (
            <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-6">
              {message}
            </div>
          )}

          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Profile Photo */}
            <section>
              <h2 className="text-xl font-bold text-[#244B3C] mb-5">
                Profile Photo
              </h2>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="w-28 h-28 rounded-full bg-[#F8F5EF] overflow-hidden flex items-center justify-center border-2 border-dashed border-[#A8B5A0]">
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt="Artist profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-4xl">👤</span>
                  )}
                </div>

                <div className="text-center sm:text-left">
                  <label className="block font-semibold text-[#292D29] mb-2">
                    Upload Your Photo
                  </label>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfileImage}
                    className="text-sm w-full"
                  />

                  <p className="text-xs text-gray-500 mt-2">
                    Maximum image size: 500 KB.
                  </p>
                </div>
              </div>
            </section>

            <hr />

            {/* Basic Information */}
            <section>
              <h2 className="text-xl font-bold text-[#244B3C] mb-5">
                Basic Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-semibold mb-2">
                    Artist Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full border border-gray-300 rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    required
                    placeholder="example@email.com"
                    className="w-full border border-gray-300 rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    maxLength="10"
                    placeholder="Enter phone number"
                    className="w-full border border-gray-300 rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">Location *</label>

                  <input
                    type="text"
                    name="location"
                    value={profile.location}
                    onChange={handleChange}
                    required
                    placeholder="Example: Mumbai, Maharashtra"
                    className="w-full border border-gray-300 rounded-lg p-3"
                  />
                </div>
              </div>
            </section>

            <hr />

            {/* Professional Information */}
            <section>
              <h2 className="text-xl font-bold text-[#244B3C] mb-5">
                Professional Information
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="block font-semibold mb-2">
                    Years of Experience *
                  </label>

                  <select
                    name="experience"
                    value={profile.experience}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-lg p-3"
                  >
                    <option value="">Select experience</option>
                    <option value="Beginner">Beginner</option>
                    <option value="1-2 Years">1-2 Years</option>
                    <option value="3-5 Years">3-5 Years</option>
                    <option value="5-10 Years">5-10 Years</option>
                    <option value="10+ Years">10+ Years</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Main Specialisation *
                  </label>

                  <select
                    name="specialty"
                    value={profile.specialty}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 rounded-lg p-3"
                  >
                    <option value="">Select specialisation</option>
                    <option value="Saree Transformation">
                      Saree Transformation
                    </option>
                    <option value="Denim Upcycling">Denim Upcycling</option>
                    <option value="Handmade Bags">Handmade Bags</option>
                    <option value="Home Decor">Home Decor</option>
                    <option value="Memory Keepsakes">Memory Keepsakes</option>
                    <option value="Clothing Upcycling">
                      Clothing Upcycling
                    </option>
                    <option value="Accessories">Accessories</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-2">Skills</label>

                  <input
                    type="text"
                    name="skills"
                    value={profile.skills}
                    onChange={handleChange}
                    placeholder="Example: Sewing, Embroidery, Patchwork"
                    className="w-full border border-gray-300 rounded-lg p-3"
                  />

                  <p className="text-xs text-gray-500 mt-2">
                    Separate multiple skills using commas.
                  </p>
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Services Offered
                  </label>

                  <textarea
                    name="services"
                    value={profile.services}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Describe the services you provide..."
                    className="w-full border border-gray-300 rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    About Yourself *
                  </label>

                  <textarea
                    name="description"
                    value={profile.description}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Tell customers about your experience, creativity and passion for sustainable fashion..."
                    className="w-full border border-gray-300 rounded-lg p-3"
                  />
                </div>
              </div>
            </section>

            <hr />

            {/* Portfolio */}
            <section>
              <h2 className="text-xl font-bold text-[#244B3C] mb-2">
                Your Creative Portfolio
              </h2>

              <p className="text-sm text-gray-500 mb-5">
                Upload pictures of your previous handmade and upcycled
                creations. You can upload a maximum of 4 images.
              </p>

              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handlePortfolioImages}
                className="w-full border border-gray-300 rounded-lg p-3"
              />

              {/* Portfolio Preview */}
              {profile.portfolio.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                  {profile.portfolio.map((image, index) => (
                    <div key={index} className="relative">
                      <img
                        src={image}
                        alt={`Portfolio work ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />

                      <button
                        type="button"
                        onClick={() => removePortfolioImage(index)}
                        className="absolute top-2 right-2 bg-red-600 text-white w-7 h-7 rounded-full"
                        aria-label={`Remove portfolio image ${index + 1}`}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#244B3C] text-white py-4 rounded-lg font-semibold hover:bg-[#1A392D] transition duration-300"
            >
              Save Artist Profile
            </button>
          </form>

          <div className="text-center mt-6">
            <Link
              to="/artist-dashboard"
              className="text-[#C47B5A] font-semibold hover:underline"
            >
              ← Back to Artist Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArtistProfileManagement;
