import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Artists", path: "/artists" },
    { name: "About Us", path: "/about" },
    { name: "My Orders", path: "/my-orders" },
    { name: "Dashboard", path: "/customer-dashboard" },
    { name: "My Requests", path: "/my-requests" },
    { name: "Artist Dashboard", path: "/artist-dashboard" },
  ];

  const linkStyle = ({ isActive }) =>
    `transition duration-300 ${
      isActive
        ? "text-[#C47B5A] font-semibold"
        : "text-[#292D29] hover:text-[#C47B5A]"
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="bg-[#F8F5EF] shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-[#244B3C]"
          onClick={closeMenu}
        >
          Stitchora<span className="text-[#C47B5A]">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7 font-medium">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkStyle}>
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-[#244B3C] font-semibold hover:text-[#C47B5A] transition"
          >
            🛒 Cart
            {totalItems > 0 && (
              <span className="absolute -top-3 -right-4 bg-[#C47B5A] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <Link
            to="/login"
            className="text-[#244B3C] font-semibold hover:text-[#C47B5A] transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-[#244B3C] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[#C47B5A] transition duration-300"
          >
            Join Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-[#244B3C] text-3xl"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-white border-t border-gray-200 px-6 py-6"
        >
          <div className="flex flex-col gap-5 font-medium">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={linkStyle}
                onClick={closeMenu}
              >
                {link.name}
              </NavLink>
            ))}

            <hr className="border-gray-200" />

            {/* Mobile Cart */}
            <Link
              to="/cart"
              onClick={closeMenu}
              className="text-[#244B3C] font-semibold"
            >
              🛒 Cart ({totalItems})
            </Link>

            <Link
              to="/login"
              onClick={closeMenu}
              className="text-[#244B3C] font-semibold"
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={closeMenu}
              className="bg-[#244B3C] text-white text-center py-3 rounded-full font-semibold hover:bg-[#C47B5A] transition"
            >
              Join Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
