const FoodModal = ({ item, onClose, onAddToCart }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-scaleIn">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/80 p-2 rounded-full hover:bg-white transition"
        >
          ✕
        </button>

        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 h-64 md:h-auto">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          </div>
          
          <div className="p-8 md:w-1/2">
            <span className="text-primary font-bold text-sm uppercase tracking-widest">{item.category}</span>
            <h2 className="text-3xl font-bold text-secondary mt-2">{item.name}</h2>
            <p className="text-gray-500 mt-4 leading-relaxed">
              {item.description} Our chef prepares this using only the freshest organic ingredients sourced daily.
            </p>
            
            <div className="mt-8 flex items-center justify-between">
              <span className="text-2xl font-bold text-secondary">${item.price.toFixed(2)}</span>
              <button 
                onClick={() => { onAddToCart(item); onClose(); }}
                className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodModal;