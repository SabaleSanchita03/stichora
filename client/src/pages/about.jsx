import { Link } from "react-router-dom";

function About() {
  return (
    <div className="bg-[#F8F5EF] text-[#292D29]">

      {/* Hero Section */}
      <section className="bg-[#244B3C] text-white py-24 px-6 text-center">
        <p className="text-[#A8B5A0] uppercase tracking-[4px] text-sm mb-5">
          Our Story
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Giving Old Clothes
          <br />
          <span className="text-[#C47B5A]">A Beautiful New Life.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-gray-200 text-lg leading-relaxed">
          Stitchora is a sustainable fashion marketplace where creativity
          meets conscious living. We transform forgotten fabrics into
          meaningful creations.
        </p>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
            Who We Are
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-6">
            Fashion That Tells a New Story
          </h2>

          <p className="text-gray-600 leading-8 mb-5">
            Stitchora is a multi-vendor sustainable fashion marketplace
            designed to give unused and old clothing a second chance.
            Instead of letting beautiful fabrics remain unused, customers
            can connect with creative artists who transform them into
            something new.
          </p>

          <p className="text-gray-600 leading-8 mb-5">
            From turning traditional sarees into modern outfits to
            transforming old denim into stylish bags, we believe every
            fabric has the potential to become something special.
          </p>

          <p className="text-gray-600 leading-8">
            Customers can also explore and purchase unique, ready-made
            upcycled products created by independent artists.
          </p>
        </div>

        <div className="bg-[#E9EDE6] rounded-3xl p-8 md:p-12 text-center">
          <span className="text-8xl block mb-6">🧵</span>

          <h3 className="text-2xl font-bold text-[#244B3C] mb-4">
            Every Thread Deserves a New Story.
          </h3>

          <p className="text-gray-600 leading-relaxed">
            We bring together people, creativity and sustainability
            to make fashion more meaningful.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
              What Drives Us
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-[#244B3C]">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Mission */}
            <div className="bg-[#F8F5EF] rounded-2xl p-9 hover:shadow-lg transition">
              <span className="text-5xl mb-6 block">🌱</span>

              <h3 className="text-2xl font-bold text-[#244B3C] mb-4">
                Our Mission
              </h3>

              <p className="text-gray-600 leading-8">
                Our mission is to encourage sustainable fashion by
                connecting customers with talented artists who can
                creatively reuse and transform old clothing. We aim
                to reduce fabric waste, support independent creators
                and make upcycled fashion accessible.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-[#F8F5EF] rounded-2xl p-9 hover:shadow-lg transition">
              <span className="text-5xl mb-6 block">✨</span>

              <h3 className="text-2xl font-bold text-[#244B3C] mb-4">
                Our Vision
              </h3>

              <p className="text-gray-600 leading-8">
                We envision a fashion community where creativity
                replaces waste, every garment has the opportunity
                for a second life, and skilled artists can grow
                their businesses through sustainable craftsmanship.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-14">
          <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
            Explore Stitchora
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#244B3C]">
            What Makes Us Special?
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            More than a shopping platform, Stitchora brings
            together creativity, personalisation and conscious fashion.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {[
            {
              icon: "👗",
              title: "Custom Clothing Transformation",
              description:
                "Turn your old sarees, dresses and other garments into beautiful new creations.",
            },
            {
              icon: "🎨",
              title: "Choose Your Artist",
              description:
                "Discover creative artists, explore their portfolios and select the right person for your project.",
            },
            {
              icon: "💬",
              title: "Personalised Quotations",
              description:
                "Receive custom price quotations from artists before approving your transformation request.",
            },
            {
              icon: "🛍️",
              title: "Ready-Made Products",
              description:
                "Explore and purchase unique upcycled clothing, bags, accessories and home decor.",
            },
            {
              icon: "🧶",
              title: "Memory Keepsakes",
              description:
                "Transform meaningful old clothes into blankets, cushions and other memorable creations.",
            },
            {
              icon: "🤝",
              title: "Support Independent Artists",
              description:
                "Help talented creators showcase their skills and grow their sustainable fashion businesses.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <span className="text-5xl block mb-6">
                {item.icon}
              </span>

              <h3 className="text-xl font-bold text-[#244B3C] mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {item.description}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Our Values */}
      <section className="bg-[#E9EDE6] py-20 px-6">

        <div className="max-w-7xl mx-auto text-center">

          <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
            What We Believe In
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#244B3C] mb-14">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {[
              ["♻️", "Sustainability", "Giving existing fabrics a new purpose."],
              ["💡", "Creativity", "Encouraging unique ideas and handmade creations."],
              ["❤️", "Community", "Connecting customers with talented artists."],
              ["🌍", "Conscious Living", "Making thoughtful fashion choices."],
            ].map((value, index) => (
              <div key={index}>
                <span className="text-5xl block mb-5">
                  {value[0]}
                </span>

                <h3 className="text-xl font-bold text-[#244B3C] mb-3">
                  {value[1]}
                </h3>

                <p className="text-gray-600 leading-7">
                  {value[2]}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#244B3C] py-20 px-6 text-center text-white">

        <h2 className="text-3xl md:text-4xl font-bold mb-5">
          Be Part of the Change.
        </h2>

        <p className="text-gray-200 max-w-2xl mx-auto leading-7 mb-9">
          Whether you want to transform your old clothes, discover
          unique creations or showcase your artistic skills,
          there is a place for you at Stitchora.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">

          <Link
            to="/shop"
            className="bg-[#C47B5A] px-8 py-3.5 rounded-lg font-semibold hover:bg-white hover:text-[#244B3C] transition"
          >
            Explore Products
          </Link>

          <Link
            to="/register"
            className="border border-white px-8 py-3.5 rounded-lg font-semibold hover:bg-white hover:text-[#244B3C] transition"
          >
            Join Stitchora
          </Link>

        </div>
      </section>

    </div>
  );
}

export default About;