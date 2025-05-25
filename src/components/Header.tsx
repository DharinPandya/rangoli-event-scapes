
import { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleGetQuote = () => {
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(href.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-red-900 text-yellow-100 py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+91 9876543210</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>events@amievents.com</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span>Creating Magical Moments Since 2010</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              {/* Tree Logo */}
              <div className="relative">
                <svg width="60" height="60" viewBox="0 0 60 60" className="drop-shadow-lg">
                  {/* Tree trunk/wood base */}
                  <rect x="22" y="45" width="16" height="12" fill="#8B4513" rx="2"/>
                  
                  {/* Tree layers */}
                  <ellipse cx="30" cy="40" rx="18" ry="8" fill="#228B22"/>
                  <ellipse cx="30" cy="32" rx="15" ry="7" fill="#32CD32"/>
                  <ellipse cx="30" cy="24" rx="12" ry="6" fill="#00FF00"/>
                  
                  {/* AMI text on tree */}
                  <text x="30" y="30" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="serif">AMI</text>
                  
                  {/* EVENTS text on wood */}
                  <text x="30" y="53" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold" fontFamily="serif">EVENTS</text>
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-red-900">Ami Events</h1>
                <p className="text-sm text-yellow-600">Traditional Indian Celebrations</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className="text-red-800 hover:text-yellow-600 font-medium transition-colors duration-300 relative group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
              <Button 
                onClick={handleGetQuote}
                className="bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Get Quote
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-red-900 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t border-yellow-200 py-4 shadow-lg">
              <nav className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item.href)}
                    className="text-red-800 hover:text-yellow-600 font-medium transition-colors duration-300 px-4 py-2 text-left"
                  >
                    {item.name}
                  </button>
                ))}
                <div className="px-4">
                  <Button 
                    onClick={handleGetQuote}
                    className="w-full bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white py-2 rounded-lg shadow-lg transition-all duration-300"
                  >
                    Get Quote
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
