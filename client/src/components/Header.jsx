import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-zinc-900 text-white p-5 sticky top-0 z-50 shadow-lg">
      <nav className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-violet-400">
          ChatApp
        </Link>

        {/* Hamburger Menu for small screens */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8 text-lg font-medium">
          <li>
            <Link
              to="/login"
              className="px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-700 transition-colors"
            >
              Login
            </Link>
          </li>
        </ul>

        {/* Mobile Menu (conditionally rendered) */}
        {isMenuOpen && (
          <div className="absolute top-16 left-0 w-full bg-zinc-800 p-5 shadow-lg md:hidden z-40">
            <ul className="flex flex-col items-center gap-6 text-base">
              <li>
                <Link
                  to="/login"
                  onClick={toggleMenu}
                  className="w-full text-center px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-700 transition-colors"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
