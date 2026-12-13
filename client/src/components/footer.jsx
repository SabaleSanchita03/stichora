import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#244B3C] text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-6">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand Information */}
          <div>
            <Link to="/" className="inline-block">
              <h2 className="text-3xl font-bold mb-3">
                Stitchora<span className="text-[#C47B5A]">.</span>
              </h2>
            </Link>

            <p className="text-[#E5E7E3] text-sm leading-relaxed mb-6">
              Every Thread Deserves a New Story.

              Discover sustainable fashion, support talented artists
              and transform old clothes into something beautiful.
            </p>

            {/* Social Media */}
            <div className="flex gap-4">

              <a
                href="#"
                aria-label="Instagram"
                className="w-11 h-11 flex items-center justify-center bg-[#A8B5A0] text-[#244B3C] rounded-full hover:bg-[#C47B5A] hover:text-white transition duration-300"
              >
                <span className="text-2xl">◎</span>
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="w-11 h-11 flex items-center justify-center bg-[#A8B5A0] text-[#244B3C] rounded-full hover:bg-[#C47B5A] hover:text-white transition duration-300"
              >
                <span className="font-bold text-xl">f</span>
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-[#E5E7E3] text-sm">

              <li>
                <Link to="/" className="hover:text-[#C47B5A] transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/shop" className="hover:text-[#C47B5A] transition">
                  Shop
                </Link>
              </li>

              <li>
                <Link to="/artists" className="hover:text-[#C47B5A] transition">
                  Explore Artists
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-[#C47B5A] transition">
                  About Us
                </Link>
              </li>

            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Customer Support
            </h3>

            <ul className="space-y-4 text-[#E5E7E3] text-sm">

              <li>
                <a href="#" className="hover:text-[#C47B5A] transition">
                  Contact Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#C47B5A] transition">
                  FAQs
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#C47B5A] transition">
                  Shipping Information
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#C47B5A] transition">
                  Return Policy
                </a>
              </li>

            </ul>
          </div>

          {/* Artist Information */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              For Artists
            </h3>

            <ul className="space-y-4 text-[#E5E7E3] text-sm">

              <li>
                <a href="#" className="hover:text-[#C47B5A] transition">
                  Become an Artist
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#C47B5A] transition">
                  Artist Guidelines
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#C47B5A] transition">
                  Sell Your Creations
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#C47B5A] transition">
                  Artist Support
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* Contact Information */}
        <div className="border-t border-[#A8B5A0]/30 mt-12 pt-8">

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 text-sm text-[#E5E7E3]">

            <div className="flex items-center justify-center gap-2">
              <span className="text-xl">✉</span>
              <span>Customer Support</span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <span className="text-xl">☎</span>
              <span>Customer Assistance</span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <span className="text-xl">⌖</span>
              <span>India</span>
            </div>

          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-[#A8B5A0]/30 mt-8 pt-6 text-center">

          <p className="text-sm text-[#E5E7E3]">
            © {new Date().getFullYear()} Stitchora. All Rights Reserved.
          </p>

          <p className="text-xs text-[#A8B5A0] mt-2">
            Made with 💚 for a sustainable future.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;