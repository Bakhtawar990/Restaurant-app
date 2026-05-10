import { useState } from 'react';
import { useCart } from '../../context/CartContext';

const Navbar = ({ onNavigate, darkMode, setDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();

  // Smart Navigation: Handles switching pages AND scrolling to sections
  const handleNavigation = (page, sectionId = null) => {
    onNavigate(page); // Switch to 'home' or 'orders'
    setIsMenuOpen(false); // Close mobile menu

    // If we want to scroll to a section (like #menu or #reservation)
    if (sectionId) {
      // We wait a tiny bit to make sure the Home page has loaded before scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // If no section, just scroll to top of the page
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <div 
            onClick={() => handleNavigation('home')} 
            className="flex-shrink-0 flex items-center cursor-pointer"
          >
            <span className="text-2xl font-bold text-primary tracking-tighter">
              FOOD<span className="text-secondary">EXPRESS</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <button onClick={() => handleNavigation('home')} className="text-gray-700 hover:text-primary font-medium transition">Home</button>
            
            {/* Scroll to Menu */}
            <button onClick={() => handleNavigation('home', 'menu')} className="text-gray-700 hover:text-primary font-medium transition">Menu</button>
            
            {/* Scroll to Reservation */}
            <button onClick={() => handleNavigation('home', 'reservation')} className="text-gray-700 hover:text-primary font-medium transition">Book Table</button>
            
            {/* Go to Orders Page */}
            <button 
              onClick={() => handleNavigation('orders')} 
              className="text-secondary hover:text-primary font-bold transition border-l pl-6 border-gray-200 flex items-center gap-2"
            >
              My Orders <span className="text-lg">📦</span>
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-100 dark:bg-slate-800 transition-colors">
              {darkMode ? '🌞' : '🌙'}
              </button>
              
            {/* Cart Icon */}
            <button onClick={() => setIsCartOpen(true)} className="relative p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition ml-2">
              <span className="text-xl">🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Buttons */}
          <div className="md:hidden flex items-center space-x-4">
            <button onClick={() => setIsCartOpen(true)} className="relative p-2">
              <span className="text-xl">🛒</span>
              {cartCount > 0 && <span className="absolute top-0 right-0 bg-primary text-white text-[10px] rounded-full px-1">{cartCount}</span>}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fadeIn text-center pb-4">
          <button onClick={() => handleNavigation('home')} className="block w-full py-4 text-gray-700 hover:bg-red-50">Home</button>
          <button onClick={() => handleNavigation('home', 'menu')} className="block w-full py-4 text-gray-700 hover:bg-red-50">Menu</button>
          <button onClick={() => handleNavigation('home', 'reservation')} className="block w-full py-4 text-gray-700 hover:bg-red-50">Book Table</button>
          <button onClick={() => handleNavigation('orders')} className="block w-full py-4 font-bold text-primary border-t border-gray-50 bg-gray-50">My Orders 📦</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;