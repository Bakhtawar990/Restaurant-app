import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const Orders = () => {
  const { orders } = useCart();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-secondary">My Order History</h1>
        <div className="text-sm bg-gray-100 px-4 py-2 rounded-full text-gray-500 font-medium">
          {orders.length} {orders.length === 1 ? 'Order' : 'Orders'} Total
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-gray-500 text-lg">You haven't placed any orders yet.</p>
          <a href="/" className="text-primary font-bold mt-4 inline-block hover:underline">
            Browse our delicious menu
          </a>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100 relative overflow-hidden"
            >
              {/* Order Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                  <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">ID: #{order.id}</p>
                  <p className="text-sm text-gray-500 font-medium">{order.date}</p>
                </div>
                <div className="flex items-center gap-3">
                   <span className="text-xs font-bold text-gray-400">Payment: {order.customer.paymentMethod.toUpperCase()}</span>
                   <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                    {order.status}
                  </span>
                </div>
              </div>

              {/* NEW: Progress Tracker Visual */}
              <div className="mb-8">
                <div className="flex justify-between mb-2">
                   <span className="text-xs font-bold text-secondary uppercase italic">Track Order</span>
                   <span className="text-xs font-bold text-primary">Estimated Delivery: 25 mins</span>
                </div>
                <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: order.status === 'Delivered' ? '100%' : '35%' }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="bg-primary h-full relative"
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                  </motion.div>
                </div>
                <div className="flex justify-between mt-2 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                  <span>Ordered</span>
                  <span>Kitchen</span>
                  <span>On the way</span>
                  <span>Arrived</span>
                </div>
              </div>

              {/* Items Summary Container */}
              <div className="bg-gray-50 rounded-2xl p-5 mb-6">
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-3 tracking-widest">Order Summary</h4>
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm items-center">
                      <div className="flex items-center gap-2">
                        <span className="bg-white border w-6 h-6 flex items-center justify-center rounded text-[10px] font-bold text-secondary">
                          {item.quantity}
                        </span>
                        <span className="text-gray-700 font-medium">{item.name}</span>
                      </div>
                      <span className="font-bold text-secondary">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Total Footer */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <div className="text-gray-400 text-xs">
                  Sent to: <span className="text-gray-600 font-medium">{order.customer.address.substring(0, 20)}...</span>
                </div>
                <div className="text-right">
                   <p className="text-gray-400 text-[10px] font-bold uppercase">Grand Total</p>
                   <p className="text-2xl font-black text-secondary">${order.total.toFixed(2)}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;