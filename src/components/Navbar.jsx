import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'About', href: '#about' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'h-16 bg-white/95 shadow-sm border-b border-gray-200 backdrop-blur-md' 
          : 'h-[70px] bg-white border-b border-gray-100'
      } flex items-center`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center transition-transform hover:scale-105">
          <img src="/logo-01.svg" alt="Impact Edge Logo" className="h-10 w-auto" />
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="text-[0.95rem] font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center px-6 py-2 font-semibold rounded-xl border-2 border-gray-300 text-text-primary hover:bg-text-primary hover:text-white hover:border-text-primary transition-all duration-300"
            >
              Let's Talk
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button 
          className="md:hidden text-text-primary focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`absolute top-full left-0 w-full bg-white border-b border-gray-200 md:hidden transition-all duration-300 origin-top ${
          isMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 font-medium text-text-secondary hover:text-accent-indigo"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a 
              href="#contact" 
              onClick={() => setIsMenuOpen(false)}
              className="block py-3 px-4 text-center rounded-xl bg-accent-indigo text-white font-semibold"
            >
              Let's Talk
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
