import { useState } from "react";
import assets from "../assets/assets";
import { links } from "../assets/data";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-primary text-headingText shadow-md z-50">
      <div className="flex justify-between items-center px-6 md:px-16 w-full h-20">
        {/* Logo */}
        <img
          src={assets.Logo}
          className="w-[150px] md:w-[180px] h-auto"
          alt="Logo"
        />

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-10 text-lg uppercase font-medium">
          {links.map((link, index) => (
            <li key={index}>
              <a
                href={link.path}
                className="flex items-center gap-2 hover:text-secondary transition-colors"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Contact */}
        <div className="hidden md:flex items-center gap-4">
          <div className="w-6 h-6 rounded-full bg-gradient-3"></div>
          <h2 className="text-lg md:text-xl cursor-pointer hover:text-secondary transition">
            Get In Touch
          </h2>
        </div>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-primary w-full absolute top-20 left-0 flex flex-col items-center gap-6 py-6 transition-all duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {links.map((link, index) => (
          <a
            key={index}
            href={link.path}
            className="uppercase text-lg hover:text-secondary transition"
            onClick={() => setMenuOpen(false)}
          >
            {link.title}
          </a>
        ))}

        <div
          className="flex items-center gap-3 mt-4 cursor-pointer"
          onClick={() => setMenuOpen(false)}
        >
          <div className="w-6 h-6 rounded-full bg-gradient-3"></div>
          <h2 className="text-lg">Get In Touch</h2>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
