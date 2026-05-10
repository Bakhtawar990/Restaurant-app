import { useState, useEffect } from 'react';
import { CartProvider, useCart } from './context/CartContext'; // Import useCart here
import Navbar from './components/layout/Navbar';
import CartDrawer from './components/cart/CartDrawer';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Orders from './pages/Orders'; // 1. Added missing import
import Toast from './components/layout/Toast'; // 2. Added missing import
import ScrollToTop from './components/layout/ScrollToTop';

// 3. We create a "Content" component so we can use useCart() safely
const AppContent = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const { toast } = useCart(); // Now this works because it's INSIDE CartProvider

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <ScrollToTop />
      <CartDrawer />
      <Navbar onNavigate={setCurrentPage}
      darkMode={darkMode}
      setDarkMode={setDarkMode} />
      
      {/* Switch between Home and Orders page */}
      {currentPage === 'home' ? <Home /> : <Orders />}
      
      {/* Global Toast Notification */}
      <Toast 
        isVisible={toast?.show} 
        message={toast?.message} 
      />
      
      <Footer />
    </div>
  );
};

function App() {
  return (
    // The Provider must be at the very top level
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;