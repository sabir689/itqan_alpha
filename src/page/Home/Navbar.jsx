import logo from '../../assets/website-removebg-preview.png';
import { useState } from 'react';
import { Link } from "react-router";
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "About", path: "/about" },
  ];

  return (
    
    <nav className="fixed top-0 left-0  w-full z-1000 bg-black/70 backdrop-blur-md border-b border-white/10 transition-all duration-300 ">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex items-center justify-between">
        
        {/* Logo */}
        <div className="shrink-0">
          <Link to="/" className="flex items-center">
            <img src={logo} alt="Itqan Alpha Logo" className="w-32 h-auto object-contain" />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="text-gray-300 hover:text-teal-400 font-medium transition-all hover:scale-105"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden lg:flex">
          <Link to="/contact" className="px-6 py-2 bg-teal-400 text-black font-bold rounded-full hover:bg-teal-300 transition-transform hover:scale-105">
            Start Your Project
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="lg:hidden text-white p-2"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black/90 backdrop-blur-lg border-b border-white/10 lg:hidden"
          >
            <div className="flex flex-col p-6 gap-4 items-center">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsOpen(false)}
                  className="text-white text-lg font-medium hover:text-teal-400"
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" className="mt-4 px-8 py-3 bg-teal-400 text-black font-bold rounded-full" onClick={() => setIsOpen(false)}>
                Start Your Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;