import { motion, AnimatePresence } from 'framer-motion';

const Toast = ({ message, isVisible, onClose }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 50, x: '-50%' }}
          className="fixed bottom-10 left-1/2 z-[100] bg-secondary text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-gray-700"
        >
          <span className="bg-primary rounded-full p-1 text-xs text-white">✓</span>
          <p className="font-bold">{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;