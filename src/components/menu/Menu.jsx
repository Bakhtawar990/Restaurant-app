import { useState } from 'react';
import { motion } from 'framer-motion';
import { menuData, categories } from '../../data/menuData';
import { useCart } from '../../context/CartContext';
import FoodCard from './FoodCard';
import FoodModal from './FoodModal';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  
  // Combine context calls into one line for cleaner code
  const { addToCart, favorites } = useCart();

  // Combined Filtering Logic
  const filteredMenu = menuData.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFavorite = showOnlyFavorites ? favorites.some(fav => fav.id === item.id) : true;
    return matchesCategory && matchesSearch && matchesFavorite;
  });

  return (
    <section id="menu" className="py-12">
      {/* 1. Header & Search Bar */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-secondary">Explore Our Menu</h2>
        
        <div className="max-w-md mx-auto mt-6 px-4">
          <input 
            type="text" 
            placeholder="Search for your favorite food..." 
            className="w-full p-4 rounded-2xl border border-gray-200 focus:outline-primary shadow-sm transition-all focus:ring-2 focus:ring-primary/20"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* 2. Filter Section (Categories + Favorites Toggle) */}
      <div className="flex flex-col items-center gap-6 mb-10">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveCategory(category);
                setShowOnlyFavorites(false); // Disable favorite filter when changing category
              }}
              className={`px-6 py-2 rounded-full font-medium transition-all
                ${activeCategory === category && !showOnlyFavorites
                  ? 'bg-primary text-white scale-105 shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-100'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Favorites Toggle Button */}
        <button
          onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
          className={`px-8 py-2 rounded-full font-bold transition-all border flex items-center gap-2 shadow-sm
            ${showOnlyFavorites 
              ? 'bg-red-500 text-white border-red-500 scale-105' 
              : 'bg-white text-red-500 border-red-200 hover:bg-red-50'
            }`}
        >
          {showOnlyFavorites ? 'Showing Liked ❤️' : 'Show Favorites ♡'}
        </button>
      </div>

      {/* 3. Food Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredMenu.map((item, index) => (
          <motion.div 
            key={item.id} 
            onClick={() => setSelectedItem(item)} 
            className="cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <FoodCard item={item} />
          </motion.div>
        ))}
      </div>

      {/* 4. Fixed Empty State (The "Show all items" fix) */}
      {filteredMenu.length === 0 && (
        <div className="text-center text-gray-500 py-20 italic bg-white rounded-3xl border border-dashed border-gray-200 mx-4">
          <p className="text-xl mb-4">Oops! No food found matching your search.</p>
          <button 
            onClick={() => {
              setSearchQuery('');           // Clear search
              setActiveCategory('All');     // Reset category
              setShowOnlyFavorites(false);  // Reset favorites filter
            }} 
            className="px-8 py-3 bg-primary text-white rounded-full font-bold shadow-lg hover:bg-red-600 transition-colors"
          >
            Show all items
          </button>
        </div>
      )}

      {/* 5. Food Modal */}
      <FoodModal 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)} 
        onAddToCart={addToCart} 
      />
    </section>
  );
};

export default Menu;