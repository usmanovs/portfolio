import React, { useState, useEffect } from 'react';
import { Menu, X, Moon } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Mission', href: '#about' },
    { name: 'Journey', href: '#experience' },
    { name: 'Impact', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2 border-b-2 border-uzbek-green' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center group cursor-pointer">
            <div className={`p-2 rounded-full border-2 ${scrolled ? 'border-uzbek-blue' : 'border-white'} mr-2 transition-colors`}>
               <Moon className={`w-4 h-4 ${scrolled ? 'text-uzbek-blue' : 'text-white'} fill-current`} />
            </div>
            <a href="#" className={`font-serif text-2xl font-bold tracking-widest uppercase ${scrolled ? 'text-gray-800' : 'text-white'}`}>
              Usmanov
              <span className={`ml-1 ${scrolled ? 'text-uzbek-red' : 'text-uzbek-gold'}`}>.DEV</span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-medium text-sm uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 ${
                  scrolled ? 'text-gray-600 hover:text-uzbek-blue' : 'text-blue-50 hover:text-white hover:underline decoration-uzbek-gold decoration-2 underline-offset-4'
                }`}
              >
                {link.name}
              </a>
            ))}
            <button className={`px-5 py-2 rounded-full font-bold text-sm shadow-md transition-transform transform hover:scale-105 ${
              scrolled ? 'bg-uzbek-blue text-white' : 'bg-white text-uzbek-blue'
            }`}>
              Download CV
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'text-gray-800' : 'text-white'} focus:outline-none`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-uzbek-blue hover:bg-blue-50 border-l-4 border-transparent hover:border-uzbek-blue transition-all"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;