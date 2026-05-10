import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('food_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [orders, setOrders] = useState(() => {
  const savedOrders = localStorage.getItem('order_history');
  return savedOrders ? JSON.parse(savedOrders) : [];
});

const [toast, setToast] = useState({ show: false, message: '' });

const showToast = (msg) => {
  setToast({ show: true, message: msg });
  setTimeout(() => setToast({ show: false, message: '' }), 3000);
};

const [favorites, setFavorites] = useState(() => {
  const saved = localStorage.getItem('food_favorites');
  return saved ? JSON.parse(saved) : [];
});

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('food_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
  localStorage.setItem('order_history', JSON.stringify(orders));
}, [orders]);

useEffect(() => {
  localStorage.setItem('food_favorites', JSON.stringify(favorites));
}, [favorites]);

  // --- NEW CHANGE 1: Function to empty the cart ---
  const clearCart = () => {
    setCart([]);
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`${product.name} added to cart!`);
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty > 0 ? newQty : 1 };
        }
        return item;
      })
    );
  };

  const processOrder = (customerDetails) => {
  const newOrder = {
    id: Date.now(),
    date: new Date().toLocaleString(),
    items: [...cart],
    total: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0) + 10.50, // Including simulated fees
    status: "Preparing",
    customer: customerDetails
  };
  setOrders([newOrder, ...orders]); // Add new order to the top of the list
  clearCart();
};

const toggleFavorite = (product) => {
  setFavorites((prev) => {
    const isExist = prev.find(item => item.id === product.id);
    if (isExist) {
      return prev.filter(item => item.id !== product.id);
    }
    return [...prev, product];
  });
};

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ 
      cart, addToCart, removeFromCart, updateQuantity, 
      cartCount, cartTotal, isCartOpen, setIsCartOpen,
      clearCart,orders,processOrder,toast,favorites, toggleFavorite // --- NEW CHANGE 2: Pass clearCart to the app ---
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);