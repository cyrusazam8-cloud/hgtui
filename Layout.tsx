import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { cn } from '@/utils/cn';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/menu', label: 'Menu' },
  { path: '/about', label: 'About' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/reservations', label: 'Reservations' },
  { path: '/events', label: 'Events' },
  { path: '/contact', label: 'Contact' },
];

const WHATSAPP_NUMBER = '971522763941';
const WHATSAPP_MESSAGE = encodeURIComponent('Hello! I would like to make a reservation at Sargon Restaurant.');
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      scrolled ? "bg-black/95 backdrop-blur-md shadow-lg shadow-black/20" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center">
            <span className="font-playfair text-2xl font-bold gradient-text">SARGON</span>
            <span className="text-gold-400 text-xs tracking-[0.3em]">مطعم سرجون</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors duration-300 hover:text-gold-400",
                  location.pathname === link.path ? "text-gold-400" : "text-white/80"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-gradient-to-r from-gold-600 to-gold-500 text-black px-5 py-2.5 rounded-full font-semibold text-sm hover:from-gold-500 hover:to-gold-400 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/30"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Reserve</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "lg:hidden absolute top-full left-0 right-0 bg-black/98 backdrop-blur-md transition-all duration-300 overflow-hidden",
        isOpen ? "max-h-[500px] border-b border-gold-400/20" : "max-h-0"
      )}>
        <div className="px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "block text-lg font-medium py-2 transition-colors duration-300",
                location.pathname === link.path ? "text-gold-400" : "text-white/80"
              )}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 bg-gradient-to-r from-gold-600 to-gold-500 text-black px-6 py-3 rounded-full font-semibold mt-4"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Reserve a Table</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-black border-t border-gold-400/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="font-playfair text-3xl font-bold gradient-text">SARGON</h3>
              <p className="text-gold-400 text-sm tracking-widest">مطعم سرجون</p>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Experience the finest authentic Levantine cuisine with stunning Burj Khalifa views in the heart of Downtown Dubai.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/sargon.ae" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-colors duration-300 group">
                <Instagram className="w-5 h-5 text-white/60 group-hover:text-black" />
              </a>
              <a href="https://www.facebook.com/sargon.restaurant.official" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-colors duration-300 group">
                <Facebook className="w-5 h-5 text-white/60 group-hover:text-black" />
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 transition-colors duration-300 group">
                <MessageCircle className="w-5 h-5 text-white/60 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-gold-400 mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/60 hover:text-gold-400 transition-colors duration-300 text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-gold-400 mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">Emaar Blvd, opposite Address Downtown Hotel, Downtown Dubai, UAE</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold-500" />
                <a href="tel:+971522763941" className="text-white/60 hover:text-gold-400 transition-colors text-sm">+971 52 276 3941</a>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-gold-500" />
                <span className="text-white/60 text-sm">Open 24 Hours</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-gold-400 mb-4">Hours</h4>
            <div className="gold-border rounded-lg p-4 bg-white/5">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-green-400 font-medium text-sm">Open Now</span>
              </div>
              <p className="text-white/80 font-semibold">24 Hours</p>
              <p className="text-white/60 text-sm">7 Days a Week</p>
              <p className="text-gold-400 text-xs mt-2">Live Music Every Evening</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Sargon Restaurant. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Emaar Blvd, Downtown Dubai • Plus Code: 57VH+4P
          </p>
        </div>
      </div>
    </footer>
  );
}

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>{children}</main>
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:bg-green-400 transition-all duration-300 hover:scale-110 animate-pulse-glow"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}
