import { useParams, Link } from "react-router-dom";
import { artists } from "./artists";

function ArtistProfile() {
  // Get artist ID from URL
  const { id } = useParams();

  // Find the selected artist
  const artist = artists.find((item) => item.id === Number(id));

  // If artist does not exist
  if (!artist) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F5EF]">
        <h2 className="text-3xl font-bold text-[#244B3C] mb-4">
          Artist Not Found
        </h2>

        <Link
          to="/artists"
          className="bg-[#244B3C] text-white px-6 py-3 rounded-lg"
        >
          Back to Artists
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F5EF] min-h-screen">
      {/* Profile Hero */}
      <section className="bg-[#244B3C] text-white py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <img
            src={artist.image}
            alt={artist.name}
            className="w-48 h-48 rounded-full object-cover border-4 border-[#A8B5A0]"
          />

          <div className="text-center md:text-left">
            <p className="text-[#A8B5A0] uppercase tracking-widest text-sm mb-3">
              Stitchora Creative Artist
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {artist.name}
            </h1>

            <p className="text-[#C47B5A] text-xl font-semibold mb-3">
              {artist.specialty}
            </p>

            <p className="text-gray-200 mb-2">📍 {artist.location}</p>

            <p className="text-gray-200">{artist.experience}</p>
          </div>
        </div>
      </section>

      {/* About Artist */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#C47B5A] uppercase tracking-widest text-sm mb-3">
              About The Artist
            </p>

            <h2 className="text-3xl font-bold text-[#244B3C] mb-6">
              Creativity That Gives Fabric A New Life
            </h2>

            <p className="text-gray-600 leading-relaxed mb-5">
              {artist.description}
            </p>

            <p className="text-gray-600 leading-relaxed">
              At Stitchora, our artists believe that every piece of fabric has
              potential. Through creativity and craftsmanship, they transform
              unused clothing into meaningful creations.
            </p>

            <Link
              to="/"
              className="inline-block mt-8 text-[#244B3C] font-semibold hover:text-[#C47B5A]"
            >
              ← Back to Home
            </Link>
          </div>

          <div>
            <img
              src={artist.work}
              alt={`${artist.name}'s creation`}
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Artist Speciality */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#C47B5A] uppercase tracking-widest text-sm mb-3">
            Expertise
          </p>

          <h2 className="text-3xl font-bold text-[#244B3C] mb-10">
            What This Artist Creates
          </h2>

          <div className="max-w-sm mx-auto bg-[#F8F5EF] rounded-xl p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-[#244B3C] mb-3">
              {artist.specialty}
            </h3>

            <p className="text-gray-600">
              Explore unique creations made with creativity, craftsmanship and
              sustainable materials.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#A8B5A0] py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-5">
          Have a Creative Idea?
        </h2>

        <p className="max-w-2xl mx-auto text-[#292D29] mb-8">
          Connect with this artist and give your old clothes a beautiful new
          story.
        </p>

        <button className="bg-[#244B3C] text-white px-8 py-3 rounded-lg hover:bg-[#C47B5A] transition">
          Request a Transformation
        </button>
      </section>
    </div>
  );
}

export default ArtistProfile;
