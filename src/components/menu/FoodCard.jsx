import { useCart } from '../../context/CartContext';

const FoodCard = ({ item }) => {
  const { addToCart, favorites, toggleFavorite } = useCart();

  const isFavorite = favorites.some(fav => fav.id === item.id);
  return (
    // We use h-full to make the card fill the grid space
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
      
      {/* 1. Fixed Height Image */}
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        <button 
  onClick={(e) => {
    e.stopPropagation();
    toggleFavorite(item);
  }}
  className="absolute top-4 left-4 z-10 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition"
>
  <span className={`text-xl ${isFavorite ? 'text-red-500' : 'text-gray-400'}`}>
    {isFavorite ? '❤️' : '🤍'}
  </span>
</button>
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
        <span className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-bold text-primary shadow-sm">
          ${item.price.toFixed(2)}
        </span>
      </div>

      {/* 2. Content Area */}
      <div className="p-5 flex flex-col flex-grow">
        
        {/* Title: Fixed height for 2 lines of text */}
        <div className="min-h-[3.5rem] mb-2">
          <h3 className="text-xl font-bold text-secondary leading-tight line-clamp-2">
            {item.name}
          </h3>
        </div>

        {/* Description: Fixed height for 3 lines of text */}
        <div className="min-h-[4.5rem] mb-4">
          <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">
            {item.description}
          </p>
        </div>
        
        {/* 3. Button: mt-auto pushes it to the very bottom */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            addToCart(item);
          }}
          className="mt-auto w-full bg-secondary hover:bg-primary text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-md active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default FoodCard;