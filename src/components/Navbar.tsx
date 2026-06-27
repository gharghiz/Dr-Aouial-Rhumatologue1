import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'À Propos', href: '#apropos' },
    { label: 'Services', href: '#services' },
    { label: 'Témoignages', href: '#temoignages' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#accueil" className="flex items-center gap-3 group">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
              scrolled ? 'bg-primary-600' : 'bg-white/20 backdrop-blur-sm'
            }`}>
              <span className={`font-heading font-bold text-xl ${
                scrolled ? 'text-white' : 'text-white'
              }`}>DR</span>
            </div>
            <div>
              <h1 className={`font-heading font-semibold text-lg leading-tight transition-colors duration-300 ${
                scrolled ? 'text-navy-900' : 'text-white'
              }`}>
                Dr Aouial
              </h1>
              <p className={`text-xs transition-colors duration-300 ${
                scrolled ? 'text-primary-600' : 'text-primary-200'
              }`}>
                Rhumatologue
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-300 hover:text-primary-500 ${
                  scrolled ? 'text-navy-800' : 'text-white/90'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:0524202983"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary-600/30 hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              Prendre RDV
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-navy-900' : 'text-white'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-navy-800 hover:text-primary-600 hover:bg-primary-50 rounded-lg text-sm font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:0524202983"
            className="block text-center bg-primary-600 hover:bg-primary-700 text-white px-5 py-3 rounded-full text-sm font-semibold transition-colors mt-2"
          >
            <span className="inline-flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Prendre Rendez-vous
            </span>
          </a>
        </div>
      </div>
    </nav>
  );
}
