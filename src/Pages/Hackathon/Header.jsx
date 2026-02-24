import React, { useState } from 'react';
import { Link } from 'react-router-dom';



// Icon for the mobile menu (hamburger/close)
const MenuIcon = ({ open }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    {open ? (
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    ) : (
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    )}
  </svg>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = [
    { name: 'About Us', href: '#aboutus' },
    { name: 'Tracks', href: '#home' }, // Assuming 'Tracks' might be part of the hero section
    { name: 'Schedule', href: '#schedule' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    // The header is now sticky, full-width, and has a slight transparency for a modern look.
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-sm shadow-md px-2 md:px-2 lg:px-4 xl:px-[135px]">
      {/* The inner container centers the content and adds responsive padding. */}
      <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto py-2 xl:py-3">
        <div className="flex justify-between items-center">
          
{/* Logo and Branding (FIXED) */}
          <div className="flex items-center">
            {/* Set a fixed height (h-16) for the logo wrapper to fit nicely within the h-20 header */}
            <Link to="/" className="h-14 w-auto"> 
              <img 
                src="/images/mainlogo.png" 
                alt="BuildUp Bootcamp Logo" 
                // Image takes full height of the link container, preserves aspect ratio
                className="h-12 xl:h-full w-auto object-contain" 
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex text-[18px] leading-[24px] space-x-8 font-medium text-gray-700 pr-90">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                className="text-base hover:text-[#782B8D] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden">
            <button
              className="p-2 text-[#782B8D] focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <MenuIcon open={isMenuOpen} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg transition-all duration-300 ease-in-out overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100 border-t border-gray-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col items-center py-4 space-y-3 font-medium text-gray-700">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="w-full text-center py-2 px-4 hover:bg-gray-50 hover:text-[#782B8D] transition-colors"
              onClick={closeMenu} // Closes the menu when a link is tapped
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;