import { useState } from 'react'; // Add this
import { useCart } from '../../context/CartContext';
import CheckoutForm from './CheckoutForm'; // Add this

const CartDrawer = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [showCheckout, setShowCheckout] = useState(false); // New state

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsCartOpen(false)}></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-xl flex flex-col h-full p-6">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-secondary">
              {showCheckout ? "Checkout" : "Your Cart"}
            </h2>
            <button onClick={() => { setIsCartOpen(false); setShowCheckout(false); }} className="text-3xl">×</button>
          </div>

          {/* Conditional Rendering: Show Items OR Checkout Form */}
          {showCheckout ? (
            <CheckoutForm onBack={() => setShowCheckout(false)} />
          ) : (
            <>
              <div className="flex-grow overflow-y-auto space-y-6">
                {cart.length === 0 ? (
                  <p className="text-center py-20">Cart is empty</p>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4">
                      <img src={item.image} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-grow">
                        <h4 className="font-bold">{item.name}</h4>
                        <div className="flex items-center gap-2">
                           <button onClick={() => updateQuantity(item.id, -1)} className="bg-gray-100 px-2 rounded">-</button>
                           <span>{item.quantity}</span>
                           <button onClick={() => updateQuantity(item.id, 1)} className="bg-gray-100 px-2 rounded">+</button>
                        </div>
                      </div>
                      <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                     {/* DELETE / TRASH BUTTON */}
    <button 
      onClick={() => removeFromCart(item.id)}
      className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
      title="Remove Item"
    >
      {/* This is a Trash Can SVG Icon */}
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    </button>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-auto border-t pt-6">
                <div className="flex justify-between text-xl font-bold mb-4">
                  <span>Total:</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <button 
                  onClick={() => setShowCheckout(true)}
                  disabled={cart.length === 0}
                  className="w-full bg-secondary text-white py-4 rounded-xl font-bold hover:bg-primary transition disabled:bg-gray-200"
                >
                  Checkout Now
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;