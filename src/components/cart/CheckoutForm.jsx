import { useState } from 'react';
import { useCart } from '../../context/CartContext';

const CheckoutForm = ({ onBack }) => {
  const { cartTotal, clearCart, setIsCartOpen } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod'); // 'cod' or 'card'
  const { processOrder } = useCart(); 

  const deliveryFee = 2.50;
  const tax = cartTotal * 0.08;
  const grandTotal = cartTotal + deliveryFee + tax;

  const handlePay = (e) => {
    e.preventDefault();
    processOrder({ 
      name: e.target[0].value,
      address: e.target[1].value,
      phone: e.target[2].value,
      paymentMethod: paymentMethod
     });
    setOrderPlaced(true);
    setTimeout(() => {
        clearCart();
        setIsCartOpen(false);
    }, 3000);
  };

  if (orderPlaced) {
    return (
      <div className="text-center py-20 flex flex-col items-center">
        <div className="text-6xl mb-4 animate-bounce">✅</div>
        <h2 className="text-3xl font-bold text-secondary mb-2">Order Confirmed!</h2>
        <p className="text-gray-500">Your order is being prepared using <span className="font-bold text-primary">{paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</span>.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <button onClick={onBack} className="text-primary font-bold mb-6 flex items-center">
        ← Change Order
      </button>

      <form onSubmit={handlePay} className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
        {/* Price Summary Card */}
        <div className="bg-gray-50 p-4 rounded-2xl space-y-2 mb-6 border border-gray-100">
          <div className="flex justify-between text-gray-600 text-sm">
            <span>Subtotal:</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600 text-sm">
            <span>Delivery:</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xl font-black pt-2 border-t text-secondary">
            <span>Total:</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Address Details */}
        <h3 className="font-bold text-gray-700">Delivery Address</h3>
        <input type="text" placeholder="Full Name" required className="w-full p-3 border rounded-xl focus:ring-2 ring-primary/20 outline-none" />
        <input type="text" placeholder="Street & House No." required className="w-full p-3 border rounded-xl focus:ring-2 ring-primary/20 outline-none" />
        <input type="tel" placeholder="Phone Number" required className="w-full p-3 border rounded-xl focus:ring-2 ring-primary/20 outline-none" />

        {/* Payment Method Selection */}
        <h3 className="font-bold text-gray-700 mt-6">Payment Method</h3>
        <div className="grid grid-cols-2 gap-4">
          <button 
            type="button"
            onClick={() => setPaymentMethod('cod')}
            className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-1 ${paymentMethod === 'cod' ? 'border-primary bg-red-50 text-primary' : 'border-gray-100 text-gray-500'}`}
          >
            <span className="text-xl">💵</span>
            <span className="text-xs font-bold">Cash</span>
          </button>
          <button 
            type="button"
            onClick={() => setPaymentMethod('card')}
            className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-1 ${paymentMethod === 'card' ? 'border-primary bg-red-50 text-primary' : 'border-gray-100 text-gray-500'}`}
          >
            <span className="text-xl">💳</span>
            <span className="text-xs font-bold">Card</span>
          </button>
        </div>

        {/* Simulated Card Fields - Only shows if 'card' is selected */}
        {paymentMethod === 'card' && (
          <div className="space-y-3 bg-gray-50 p-4 rounded-2xl animate-fadeIn">
            <input type="text" placeholder="Card Number (16 digits)" required className="w-full p-3 border rounded-xl text-sm" maxLength="16" />
            <div className="grid grid-cols-2 gap-3">
              <input type="text" placeholder="MM/YY" required className="p-3 border rounded-xl text-sm" maxLength="5" />
              <input type="text" placeholder="CVV" required className="p-3 border rounded-xl text-sm" maxLength="3" />
            </div>
          </div>
        )}

        <button type="submit" className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-xl hover:scale-[1.02] active:scale-[0.98] transition mt-6">
          {paymentMethod === 'cod' ? 'Place Order' : `Pay $${grandTotal.toFixed(2)}`}
        </button>
      </form>
    </div>
  );
};

export default CheckoutForm;