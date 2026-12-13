import { useState } from "react";
import { Link } from "react-router-dom";

// Artist Work Images
import ananyaWork from "../assets/product6.jpg";
import riyaWork from "../assets/product7.jpg";
import priyaWork from "../assets/product4.jpg";
import snehaWork from "../assets/product2.jpg";

// Artist Profile Images
import ananya from "../assets/artists/ananya.jpg";
import riya from "../assets/artists/riya.jpg";
import priya from "../assets/artists/priya.jpg";
import sneha from "../assets/artists/sneha.jpg";

// Artist Data
export const artists = [
  {
    id: 1,
    name: "Ananya Sharma",
    specialty: "Saree Transformation",
    location: "Mumbai, Maharashtra",
    experience: "4 Years Experience",
    description:
      "I transform traditional sarees into beautiful contemporary outfits while preserving their original charm.",
    image: ananya,
    work: ananyaWork,
  },
  {
    id: 2,
    name: "Riya Mehta",
    specialty: "Handmade Bags",
    location: "Pune, Maharashtra",
    experience: "3 Years Experience",
    description:
      "I create unique handbags and accessories using old fabrics, denim and leftover textiles.",
    image: riya,
    work: riyaWork,
  },
  {
    id: 3,
    name: "Priya Patel",
    specialty: "Home Decor",
    location: "Ahmedabad, Gujarat",
    experience: "5 Years Experience",
    description:
      "I turn unused fabrics into beautiful cushions, quilts and decorative pieces for your home.",
    image: priya,
    work: priyaWork,
  },
  {
    id: 4,
    name: "Sneha Desai",
    specialty: "Denim Upcycling",
    location: "Thane, Maharashtra",
    experience: "2 Years Experience",
    description:
      "I give old denim a new life by creating jackets, bags and stylish everyday accessories.",
    image: sneha,
    work: snehaWork,
  },
];

function Artists() {
  const [search, setSearch] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  const specialties = [
    "All",
    "Saree Transformation",
    "Handmade Bags",
    "Home Decor",
    "Denim Upcycling",
  ];

  // Search and filter artists
  const filteredArtists = artists.filter((artist) => {
    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      artist.name.toLowerCase().includes(searchText) ||
      artist.specialty.toLowerCase().includes(searchText) ||
      artist.location.toLowerCase().includes(searchText);

    const matchesSpecialty =
      selectedSpecialty === "All" || artist.specialty === selectedSpecialty;

    return matchesSearch && matchesSpecialty;
  });

  // Clear search and filters
  const clearFilters = () => {
    setSearch("");
    setSelectedSpecialty("All");
  };

  return (
    <div className="bg-[#F8F5EF] min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#244B3C] text-white py-20 px-6 text-center">
        <p className="text-[#A8B5A0] uppercase tracking-[4px] text-sm mb-4">
          Meet Our Creative Community
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Meet The Artists <br />
          <span className="text-[#C47B5A]">Behind Every Creation.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-[#E5E7E3] leading-relaxed">
          Discover talented creators who transform forgotten fabrics into
          beautiful, meaningful and sustainable creations.
        </p>
      </section>

      {/* Artists Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Section Heading */}
        <div className="mb-10">
          <p className="text-[#C47B5A] uppercase tracking-widest text-sm mb-2">
            Our Community
          </p>

          <h2 className="text-3xl font-bold text-[#292D29] mb-3">
            Discover Our Artists
          </h2>

          <p className="text-gray-600">
            Find the right creative expert for your next transformation.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by artist name, specialisation or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-2/3 lg:w-1/2 border border-gray-300 bg-white rounded-lg px-5 py-3 outline-none focus:border-[#244B3C] focus:ring-2 focus:ring-[#A8B5A0] transition"
          />
        </div>

        {/* Specialty Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {specialties.map((specialty) => (
            <button
              key={specialty}
              onClick={() => setSelectedSpecialty(specialty)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition duration-300 ${
                selectedSpecialty === specialty
                  ? "bg-[#244B3C] text-white shadow-md"
                  : "bg-white text-[#244B3C] border border-[#A8B5A0] hover:bg-[#A8B5A0]"
              }`}
            >
              {specialty}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600 text-sm">
            Showing{" "}
            <span className="font-semibold text-[#244B3C]">
              {filteredArtists.length}
            </span>{" "}
            {filteredArtists.length === 1 ? "artist" : "artists"}
          </p>

          {(search || selectedSpecialty !== "All") && (
            <button
              onClick={clearFilters}
              className="text-[#C47B5A] text-sm font-semibold hover:underline"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Artist Cards */}
        {filteredArtists.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredArtists.map((artist) => (
              <div
                key={artist.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group flex flex-col"
              >
                {/* Artist Profile Image */}
                <div className="h-64 overflow-hidden">
                  <img
                    src={artist.image}
                    alt={artist.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                {/* Artist Details */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold text-[#292D29] mb-2">
                    {artist.name}
                  </h3>

                  <p className="text-[#C47B5A] text-sm font-semibold mb-3">
                    {artist.specialty}
                  </p>

                  <p className="text-gray-500 text-sm mb-2">
                    📍 {artist.location}
                  </p>

                  <p className="text-gray-500 text-sm mb-4">
                    {artist.experience}
                  </p>

                  <p className="text-gray-600 text-sm leading-relaxed mb-5">
                    {artist.description}
                  </p>

                  {/* Sample Work */}
                  <div className="mb-5 mt-auto">
                    <p className="text-sm font-semibold text-[#244B3C] mb-2">
                      Sample Creation
                    </p>

                    <img
                      src={artist.work}
                      alt={`${artist.name}'s sample creation`}
                      loading="lazy"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  </div>

                  {/* View Profile Button */}
                  <Link
                    to={`/artists/${artist.id}`}
                    className="block w-full text-center bg-[#244B3C] text-white py-3 rounded-lg hover:bg-[#C47B5A] transition duration-300 font-medium"
                  >
                    View Artist Profile →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* No Artists Found */
          <div className="text-center py-20 bg-white rounded-xl">
            <div className="text-5xl mb-5">🔍</div>

            <h3 className="text-2xl font-semibold text-[#244B3C] mb-3">
              No Artists Found
            </h3>

            <p className="text-gray-600 mb-6">
              Try searching for another artist or specialisation.
            </p>

            <button
              onClick={clearFilters}
              className="bg-[#244B3C] text-white px-6 py-3 rounded-lg hover:bg-[#C47B5A] transition"
            >
              Clear Search
            </button>
          </div>
        )}
      </section>

      {/* Join as Artist CTA */}
      <section className="bg-[#A8B5A0] py-16 px-6 text-center">
        <p className="text-[#244B3C] uppercase tracking-widest text-sm mb-3">
          Become a Creator
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-5">
          Are You a Creative Artist?
        </h2>

        <p className="max-w-2xl mx-auto text-[#292D29] mb-8 leading-relaxed">
          Turn your creativity into opportunities. Join Stitchora, showcase your
          work and connect with customers who value sustainable fashion.
        </p>

        <Link
          to="/register"
          className="inline-block bg-[#244B3C] text-white px-8 py-3 rounded-lg hover:bg-[#C47B5A] transition duration-300 font-medium"
        >
          Join as an Artist →
        </Link>
      </section>
    </div>
  );
}

export default Artists;
