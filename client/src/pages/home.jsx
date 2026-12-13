import artist1 from "../assets/artist1.jpg";
import artist2 from "../assets/artist2.jpg";
import artist3 from "../assets/artist3.jpg";
import heroImage from "../assets/hero.png";
import before1 from "../assets/before1.jpg";
import after1 from "../assets/after1.jpg";
import before2 from "../assets/before2.jpg";
import after2 from "../assets/after2.jpg";
import before3 from "../assets/before3.jpg";
import after3 from "../assets/after3.jpg";
import product1 from "../assets/product1.jpg";
import product2 from "../assets/product2.jpg";
import product3 from "../assets/product3.jpg";
import product4 from "../assets/product4.jpg";
import product5 from "../assets/product5.jpg";
import product6 from "../assets/product6.jpg";
import product7 from "../assets/product7.jpg";
import product8 from "../assets/product8.jpg";


function Home() {
  return (
    <div className="bg-[#F8F5EF] min-h-screen">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <p className="text-[#C47B5A] uppercase tracking-[4px] text-sm font-semibold mb-5">
            Sustainable Fashion Marketplace
          </p>

          <h1 className="text-5xl md:text-6xl font-bold text-[#244B3C] leading-tight mb-6">
            Give Your Old Clothes
            <span className="text-[#C47B5A]"> A New Story.</span>
          </h1>

          <p className="text-[#292D29] text-lg leading-relaxed mb-8">
            Transform your old clothes into something beautiful.
            Discover talented artists, customise your fashion and
            make sustainability a part of your style.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-[#244B3C] text-white px-7 py-3 rounded-full hover:bg-[#C47B5A] transition">
              Explore Collection
            </button>

            <button className="border border-[#244B3C] text-[#244B3C] px-7 py-3 rounded-full hover:bg-[#244B3C] hover:text-white transition">
              Transform Your Clothes
            </button>
          </div>
        </div>

        {/* Image Placeholder */}
       <div className="rounded-3xl h-[400px] overflow-hidden shadow-lg">
  <img
    src={heroImage}
    alt="Sustainable fashion and clothing transformation"
    className="w-full h-full object-cover"
  />
</div>

      </section>

     {/* Categories Section */}
<section className="bg-white py-20 px-6">
  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-14">
      <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
        Explore Stitchora
      </p>

      <h2 className="text-4xl font-bold text-[#244B3C] mb-4">
        Explore Our Categories
      </h2>

      <p className="text-gray-600 max-w-2xl mx-auto">
        Discover creative ways to give old fabrics and clothes
        a beautiful new life.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

      {[
        {
          icon: "👗",
          title: "Upcycled Clothing",
          description: "Discover stylish outfits made from pre-loved fabrics."
        },
        {
          icon: "🥻",
          title: "Saree Transformations",
          description: "Turn your old sarees into beautiful modern outfits."
        },
        {
          icon: "👜",
          title: "Handmade Bags",
          description: "Explore unique tote bags, sling bags and handbags."
        },
        {
          icon: "💍",
          title: "Accessories",
          description: "Discover handmade jewellery, scrunchies and more."
        },
        {
          icon: "🏡",
          title: "Home Décor",
          description: "Give your home a sustainable and creative touch."
        },
        {
          icon: "🧸",
          title: "Memory Keepsakes",
          description: "Transform childhood clothes into blankets, quilts and soft toys."
        },
        {
          icon: "👖",
          title: "Denim Upcycling",
          description: "Give old denim a fresh look with creative designs."
        },
        {
          icon: "🧵",
          title: "Custom Creations",
          description: "Bring your ideas to life with personalised transformations."
        }
      ].map((category, index) => (

        <div
          key={index}
          className="bg-[#F8F5EF] p-8 rounded-2xl text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer"
        >
          <div className="text-5xl mb-5">
            {category.icon}
          </div>

          <h3 className="text-xl font-semibold text-[#244B3C] mb-3">
            {category.title}
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed">
            {category.description}
          </p>
        </div>

      ))}

    </div>
  </div>
</section>


{/* How Stitchora Works Section */}
<section className="bg-[#244B3C] py-20 mt-16">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">
      <p className="text-[#A8B5A0] uppercase tracking-[3px] text-sm font-semibold mb-3">
        Simple & Sustainable
      </p>

      <h2 className="text-4xl font-bold text-white mb-4">
        How Stitchora Works
      </h2>

      <p className="text-[#E5E7E3] max-w-2xl mx-auto">
        Your old clothes deserve another chance. Follow four simple steps
        to turn them into something extraordinary.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* Step 1 */}
      <div className="text-center">
        <div className="w-16 h-16 bg-[#A8B5A0] text-[#244B3C] rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
          01
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">
          Upload Your Clothes
        </h3>
        <p className="text-[#E5E7E3] text-sm leading-relaxed">
          Upload pictures of your old sarees, dresses or unused clothes
          that you want to transform.
        </p>
      </div>

      {/* Step 2 */}
      <div className="text-center">
        <div className="w-16 h-16 bg-[#A8B5A0] text-[#244B3C] rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
          02
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">
          Choose Your Artist
        </h3>
        <p className="text-[#E5E7E3] text-sm leading-relaxed">
          Explore artist portfolios, compare their work and select
          someone who matches your style.
        </p>
      </div>

      {/* Step 3 */}
      <div className="text-center">
        <div className="w-16 h-16 bg-[#A8B5A0] text-[#244B3C] rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
          03
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">
          Approve Your Design
        </h3>
        <p className="text-[#E5E7E3] text-sm leading-relaxed">
          Receive a custom quotation from your chosen artist and
          approve it before the work begins.
        </p>
      </div>

      {/* Step 4 */}
      <div className="text-center">
        <div className="w-16 h-16 bg-[#A8B5A0] text-[#244B3C] rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
          04
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">
          Receive Your Creation
        </h3>
        <p className="text-[#E5E7E3] text-sm leading-relaxed">
          Track the transformation and receive your beautifully
          redesigned clothing.
        </p>
      </div>

    </div>
  </div>
</section>


{/* Featured Artists Section */}
<section className="max-w-7xl mx-auto px-6 py-20">

  <div className="flex flex-col md:flex-row justify-between items-center mb-12">
    <div>
      <p className="text-[#C47B5A] uppercase tracking-[3px] text-sm font-semibold mb-3">
        Meet Our Creators
      </p>

      <h2 className="text-4xl font-bold text-[#244B3C]">
        Discover Our Artists
      </h2>

      <p className="text-gray-600 mt-3">
        Meet the creative minds behind every beautiful transformation.
      </p>
    </div>

    <button className="mt-6 md:mt-0 border border-[#244B3C] text-[#244B3C] px-6 py-3 rounded-full hover:bg-[#244B3C] hover:text-white transition">
      Explore All Artists →
    </button>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

    {/* Artist 1 */}
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition">
    <img
  src={artist1}
  alt="Aditi - Clothing Transformation Artist"
  className="w-full h-56 object-cover"
/>

      <div className="p-6">
        <h3 className="text-xl font-bold text-[#244B3C]">
          Aditi's Creations
        </h3>
        <p className="text-[#C47B5A] text-sm font-medium mt-1">
          Clothing Transformation Specialist
        </p>
        <p className="text-gray-600 text-sm mt-4 leading-relaxed">
          Specialises in transforming traditional sarees into modern
          outfits, dresses and designer accessories.
        </p>

        <div className="flex justify-between items-center mt-6">
          <span className="text-sm text-gray-500">⭐ 4.9 Rating</span>
          <button className="text-[#244B3C] font-semibold hover:text-[#C47B5A]">
            View Portfolio →
          </button>
        </div>
      </div>
    </div>

    {/* Artist 2 */}
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition">
      <img
  src={artist2}
  alt="Meera - Sustainable Fashion Designer"
  className="w-full h-56 object-cover"
/>

      <div className="p-6">
        <h3 className="text-xl font-bold text-[#244B3C]">
          Meera's Art Studio
        </h3>
        <p className="text-[#C47B5A] text-sm font-medium mt-1">
          Sustainable Fashion Designer
        </p>
        <p className="text-gray-600 text-sm mt-4 leading-relaxed">
          Creates unique fashion pieces using unused fabrics,
          old dresses and traditional clothing.
        </p>

        <div className="flex justify-between items-center mt-6">
          <span className="text-sm text-gray-500">⭐ 4.8 Rating</span>
          <button className="text-[#244B3C] font-semibold hover:text-[#C47B5A]">
            View Portfolio →
          </button>
        </div>
      </div>
    </div>

    {/* Artist 3 */}
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition">
     <img
  src={artist3}
  alt="Kavya - Handmade Accessories Artist"
  className="w-full h-56 object-cover"
/>

      <div className="p-6">
        <h3 className="text-xl font-bold text-[#244B3C]">
          ReArt by Kavya
        </h3>
        <p className="text-[#C47B5A] text-sm font-medium mt-1">
          Handmade Accessories Artist
        </p>
        <p className="text-gray-600 text-sm mt-4 leading-relaxed">
          Converts leftover fabrics into beautiful handbags,
          accessories and creative handmade products.
        </p>

        <div className="flex justify-between items-center mt-6">
          <span className="text-sm text-gray-500">⭐ 4.9 Rating</span>
          <button className="text-[#244B3C] font-semibold hover:text-[#C47B5A]">
            View Portfolio →
          </button>
        </div>
      </div>
    </div>

  </div>
</section>

{/* Featured Products */}
<section className="bg-[#F8F5EF] py-20 px-6">
  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-12">
      <p className="text-[#C47B5A] uppercase tracking-widest text-sm font-semibold mb-3">
        Made with creativity
      </p>

      <h2 className="text-4xl font-bold text-[#244B3C] mb-4">
        Featured Creations
      </h2>

      <p className="text-gray-600 max-w-2xl mx-auto">
        Discover beautiful handmade products and sustainable fashion
        creations crafted from pre-loved materials.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

      {[
        { image: product1, name: "Upcycled Saree Tote Bag", category: "Handmade Bags", price: "₹799" },
        { image: product2, name: "Denim Patchwork Jacket", category: "Upcycled Clothing", price: "₹1,499" },
        { image: product3, name: "Memory Keepsake Blanket", category: "Memory Keepsakes", price: "₹1,999" },
        { image: product4, name: "Patchwork Cushion Cover", category: "Home Décor", price: "₹499" },
        { image: product5, name: "Handmade Fabric Scrunchies", category: "Accessories", price: "₹299" },
        { image: product6, name: "Upcycled Saree Dress", category: "Women's Clothing", price: "₹1,499" },
        { image: product7, name: "Handcrafted Sling Bag", category: "Handmade Bags", price: "₹899" },
        { image: product8, name: "Patchwork Baby Quilt", category: "Memory Keepsakes", price: "₹1,799" },
      ].map((product, index) => (

        <div
          key={index}
          className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group"
        >
          <div className="overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
            />
          </div>

          <div className="p-5">
            <p className="text-xs uppercase tracking-wider text-[#C47B5A] mb-2">
              {product.category}
            </p>

            <h3 className="text-lg font-semibold text-[#244B3C] mb-3">
              {product.name}
            </h3>

            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-[#292D29]">
                {product.price}
              </span>

              <button className="bg-[#244B3C] text-white px-4 py-2 rounded-full text-sm hover:bg-[#C47B5A] transition">
                View Product
              </button>
            </div>
          </div>
        </div>

      ))}

    </div>

    <div className="text-center mt-12">
      <button className="border-2 border-[#244B3C] text-[#244B3C] px-8 py-3 rounded-full font-semibold hover:bg-[#244B3C] hover:text-white transition">
        Explore All Products
      </button>
    </div>

  </div>
</section>


{/* Before & After Transformation Section */}
<section className="bg-[#F8F5EF] py-20">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-12">
      <p className="text-[#C47B5A] uppercase tracking-[3px] text-sm font-semibold mb-3">
        The Art of Reuse
      </p>

      <h2 className="text-4xl font-bold text-[#244B3C] mb-4">
        Old Clothes, New Stories
      </h2>

      <p className="text-gray-600 max-w-2xl mx-auto">
        See how talented artists transform forgotten fabrics
        into unique and beautiful creations.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-10">

      {/* Transformation 1 */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm">

        <div className="grid grid-cols-2">

          <div>
            <img
              src={before1}
              alt="Old saree before transformation"
              className="w-full h-64 object-cover"
            />
            <p className="text-center bg-[#292D29] text-white py-3 font-medium">
              BEFORE
            </p>
          </div>

          <div>
            <img
              src={after1}
              alt="Saree transformed into a dress"
              className="w-full h-64 object-cover"
            />
            <p className="text-center bg-[#244B3C] text-white py-3 font-medium">
              AFTER
            </p>
          </div>

        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-[#244B3C]">
            Saree to Designer Dress
          </h3>
          <p className="text-gray-600 text-sm mt-2">
            An old traditional saree transformed into a
            beautiful contemporary outfit.
          </p>
        </div>

      </div>

      {/* Transformation 2 */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm">

        <div className="grid grid-cols-2">

          <div>
            <img
              src={before2}
              alt="Old denim before transformation"
              className="w-full h-64 object-cover"
            />
            <p className="text-center bg-[#292D29] text-white py-3 font-medium">
              BEFORE
            </p>
          </div>

          <div>
            <img
              src={after2}
              alt="Denim transformed into a handbag"
              className="w-full h-64 object-cover"
            />
            <p className="text-center bg-[#244B3C] text-white py-3 font-medium">
              AFTER
            </p>
          </div>

        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold text-[#244B3C]">
            Old Denim to Stylish Bag
          </h3>
          <p className="text-gray-600 text-sm mt-2">
            Unused denim fabric redesigned into a fashionable
            handmade accessory.
          </p>
        </div>

      </div>

      {/* Transformation 3 */}
<div className="bg-white rounded-3xl overflow-hidden shadow-sm">

  <div className="grid grid-cols-2">

    <div>
      <img
        src={before3}
        alt="Old children's clothes"
        className="w-full h-64 object-cover"
      />
      <p className="text-center bg-[#292D29] text-white py-3 font-medium">
        BEFORE
      </p>
    </div>

    <div>
      <img
        src={after3}
        alt="Baby clothes transformed into a blanket"
        className="w-full h-64 object-cover"
      />
      <p className="text-center bg-[#244B3C] text-white py-3 font-medium">
        AFTER
      </p>
    </div>

  </div>

  <div className="p-6">
    <h3 className="text-xl font-bold text-[#244B3C]">
      Childhood Clothes to Memory Blanket
    </h3>

    <p className="text-gray-600 text-sm mt-2">
      Preserve childhood memories by transforming
      outgrown clothes into a personalised keepsake blanket.
    </p>
  </div>

</div>

    </div>

  </div>

</section>

{/* Join as an Artist Section */}
<section className="bg-white py-20 px-6">

  <div className="max-w-7xl mx-auto">

    <div className="bg-[#244B3C] rounded-3xl overflow-hidden">

      <div className="grid md:grid-cols-2 items-center">

        {/* Left Content */}
        <div className="p-10 md:p-16">

          <p className="text-[#A8B5A0] uppercase tracking-[3px] text-sm font-semibold mb-4">
            Become a Stitchora Artist
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Turn Your Creativity Into Opportunity.
          </h2>

          <p className="text-[#E5E7E3] leading-relaxed mb-8">
            Showcase your creativity, connect with customers,
            transform pre-loved garments and sell your own
            sustainable fashion creations.
          </p>

          <div className="flex flex-wrap gap-4">

            <button className="bg-[#C47B5A] text-white px-7 py-3 rounded-full font-semibold hover:bg-white hover:text-[#244B3C] transition">
              Join as an Artist →
            </button>

            <button className="border border-white text-white px-7 py-3 rounded-full hover:bg-white hover:text-[#244B3C] transition">
              Learn More
            </button>

          </div>

        </div>

        {/* Right Content */}
        <div className="bg-[#A8B5A0] h-full min-h-[350px] flex items-center justify-center p-10">

          <div className="text-center">

            <div className="text-8xl mb-6">
              🧵
            </div>

            <h3 className="text-3xl font-bold text-[#244B3C] mb-4">
              Your Art. Your Story.
            </h3>

            <p className="text-[#244B3C] max-w-sm mx-auto">
              Create something meaningful and give every
              fabric a beautiful second life.
            </p>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

{/* Stitchora Impact Section */}
<section className="bg-[#F8F5EF] py-20 px-6">

  <div className="max-w-7xl mx-auto">

    {/* Section Heading */}
    <div className="text-center mb-14">

      <p className="text-[#C47B5A] uppercase tracking-[3px] text-sm font-semibold mb-3">
        Small Changes, Big Difference
      </p>

      <h2 className="text-4xl font-bold text-[#244B3C] mb-4">
        Our Sustainable Impact
      </h2>

      <p className="text-gray-600 max-w-2xl mx-auto">
        Every transformed garment tells a story of creativity,
        conscious choices and a more sustainable future.
      </p>

    </div>

    {/* Impact Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

      {/* Card 1 */}
      <div className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-lg transition">

        <div className="text-5xl mb-5">♻️</div>

        <h3 className="text-xl font-bold text-[#244B3C] mb-3">
          Garments Reimagined
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed">
          Giving unused clothing and fabrics a beautiful second life.
        </p>

      </div>

      {/* Card 2 */}
      <div className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-lg transition">

        <div className="text-5xl mb-5">🎨</div>

        <h3 className="text-xl font-bold text-[#244B3C] mb-3">
          Independent Artists
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed">
          Supporting talented creators and their unique craftsmanship.
        </p>

      </div>

      {/* Card 3 */}
      <div className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-lg transition">

        <div className="text-5xl mb-5">🧵</div>

        <h3 className="text-xl font-bold text-[#244B3C] mb-3">
          Unique Creations
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed">
          Encouraging handmade, personalised and one-of-a-kind fashion.
        </p>

      </div>

      {/* Card 4 */}
      <div className="bg-white p-8 rounded-2xl text-center shadow-sm hover:shadow-lg transition">

        <div className="text-5xl mb-5">💚</div>

        <h3 className="text-xl font-bold text-[#244B3C] mb-3">
          Conscious Choices
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed">
          Inspiring people to reuse, redesign and shop more thoughtfully.
        </p>

      </div>

    </div>

    {/* Closing Message */}
    <div className="text-center mt-14">

      <h3 className="text-2xl font-semibold text-[#244B3C] mb-3">
        Every Thread Deserves a New Story.
      </h3>

      <p className="text-gray-600">
        Be a part of the change. Choose sustainable fashion with Stitchora.
      </p>

    </div>

  </div>

</section>

    </div>
  );
}

export default Home;