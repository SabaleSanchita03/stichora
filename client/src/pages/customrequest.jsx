import { useState } from "react";
import { Link } from "react-router-dom";

function CustomRequest() {
  const [formData, setFormData] = useState({
    clothingType: "",
    transformation: "",
    description: "",
    budget: "",
    preferredArtist: "Any Available Artist",
    deliveryPreference: "Pickup Required",
  });

  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Handle text fields
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle image uploads
  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    if (selectedFiles.length > 3) {
      setError("You can upload a maximum of 3 images.");
      return;
    }

    const validFiles = selectedFiles.filter((file) =>
      file.type.startsWith("image/"),
    );

    if (validFiles.length !== selectedFiles.length) {
      setError("Please select image files only.");
      return;
    }

    const oversizedFile = validFiles.some(
      (file) => file.size > 5 * 1024 * 1024,
    );

    if (oversizedFile) {
      setError("Each image must be smaller than 5 MB.");
      return;
    }

    setError("");
    setImages(validFiles);

    previews.forEach((url) => URL.revokeObjectURL(url));

    const imagePreviews = validFiles.map((file) => URL.createObjectURL(file));

    setPreviews(imagePreviews);
  };

  // Submit custom request
  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (
      !formData.clothingType ||
      !formData.transformation ||
      !formData.description ||
      !formData.budget
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (images.length === 0) {
      setError("Please upload at least one clothing image.");
      return;
    }

    const newRequest = {
      id: `REQ-${Date.now()}`,
      ...formData,
      images: images.map((image) => image.name),
      requestDate: new Date().toISOString(),
      status: "Pending",
    };

    try {
      const savedRequests = JSON.parse(
        localStorage.getItem("stitchora-requests") || "[]",
      );

      localStorage.setItem(
        "stitchora-requests",
        JSON.stringify([newRequest, ...savedRequests]),
      );

      setMessage(
        "Your transformation request has been submitted successfully!",
      );

      setFormData({
        clothingType: "",
        transformation: "",
        description: "",
        budget: "",
        preferredArtist: "Any Available Artist",
        deliveryPreference: "Pickup Required",
      });

      setImages([]);
      previews.forEach((url) => URL.revokeObjectURL(url));
      setPreviews([]);

      e.target.reset();
    } catch (err) {
      setError("Unable to save your request. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] py-12 px-4">
      {/* Page Heading */}
      <div className="max-w-3xl mx-auto text-center mb-10">
        <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
          Give Your Clothes a New Life
        </p>

        <h1 className="text-3xl md:text-5xl font-bold text-[#244B3C] mb-4">
          Custom Clothing Transformation
        </h1>

        <p className="text-gray-600 leading-relaxed">
          Have old clothes that you no longer wear? Upload their pictures,
          describe your creative idea, and let our talented artists transform
          them into something beautiful.
        </p>
      </div>

      {/* Request Form */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">
        {message && (
          <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-6">
            {message}
            <p className="text-sm mt-2">
              Your request is saved in this browser for demonstration.
            </p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Clothing Type */}
          <div>
            <label className="block font-semibold text-[#292D29] mb-2">
              What type of clothing do you have? *
            </label>

            <select
              name="clothingType"
              value={formData.clothingType}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#244B3C]"
            >
              <option value="">Select clothing type</option>
              <option value="Saree">Saree</option>
              <option value="Kurti">Kurti</option>
              <option value="Jeans">Jeans</option>
              <option value="Shirt">Shirt</option>
              <option value="Dress">Dress</option>
              <option value="Baby Clothes">Baby Clothes</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Transformation Type */}
          <div>
            <label className="block font-semibold text-[#292D29] mb-2">
              What would you like to create? *
            </label>

            <select
              name="transformation"
              value={formData.transformation}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#244B3C]"
            >
              <option value="">Select transformation</option>
              <option value="New Outfit">New Outfit</option>
              <option value="Handmade Bag">Handmade Bag</option>
              <option value="Home Decor">Home Decor</option>
              <option value="Accessories">Accessories</option>
              <option value="Memory Keepsake">Memory Keepsake</option>
              <option value="Other Creative Design">
                Other Creative Design
              </option>
            </select>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block font-semibold text-[#292D29] mb-2">
              Upload Clothing Images *
            </label>

            <p className="text-sm text-gray-500 mb-3">
              Upload up to 3 images. Maximum size: 5 MB per image.
            </p>

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            />

            {/* Image Preview */}
            {previews.length > 0 && (
              <div className="grid grid-cols-3 gap-3 mt-4">
                {previews.map((preview, index) => (
                  <img
                    key={index}
                    src={preview}
                    alt={`Clothing preview ${index + 1}`}
                    className="w-full h-28 object-cover rounded-lg"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold text-[#292D29] mb-2">
              Describe Your Idea *
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Example: I have an old saree and want to transform it into a beautiful traditional gown..."
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#244B3C]"
            />
          </div>

          {/* Budget */}
          <div>
            <label className="block font-semibold text-[#292D29] mb-2">
              Your Expected Budget *
            </label>

            <select
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="">Select your budget</option>
              <option value="Below ₹500">Below ₹500</option>
              <option value="₹500 - ₹1000">₹500 - ₹1000</option>
              <option value="₹1000 - ₹2000">₹1000 - ₹2000</option>
              <option value="₹2000 - ₹5000">₹2000 - ₹5000</option>
              <option value="Above ₹5000">Above ₹5000</option>
            </select>
          </div>

          {/* Preferred Artist */}
          <div>
            <label className="block font-semibold text-[#292D29] mb-2">
              Preferred Artist
            </label>

            <select
              name="preferredArtist"
              value={formData.preferredArtist}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="Any Available Artist">Any Available Artist</option>
              <option value="Ananya Sharma">Ananya Sharma</option>
              <option value="Riya Mehta">Riya Mehta</option>
              <option value="Priya Patel">Priya Patel</option>
              <option value="Sneha Desai">Sneha Desai</option>
            </select>
          </div>

          {/* Delivery Preference */}
          <div>
            <label className="block font-semibold text-[#292D29] mb-2">
              Delivery Preference
            </label>

            <select
              name="deliveryPreference"
              value={formData.deliveryPreference}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3"
            >
              <option value="Pickup Required">Pickup Required</option>
              <option value="Self Delivery">I Will Deliver It</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#244B3C] text-white py-4 rounded-lg font-semibold hover:bg-[#1A392D] transition duration-300"
          >
            Submit Transformation Request
          </button>
        </form>

        <div className="text-center mt-6">
          <Link
            to="/artists"
            className="text-[#C47B5A] font-semibold hover:underline"
          >
            Explore Our Artists →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CustomRequest;
