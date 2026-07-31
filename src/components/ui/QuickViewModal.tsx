import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle } from 'lucide-react';
import { Product } from '../../types';
import { WHATSAPP_NUMBER } from '../../data';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  if (!product) return null;

  const handleOrder = () => {
    const text = `Hi, I'm interested in the ${product.name} (₹${product.price}). Can you share more details?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-5xl rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={onClose}
                className="absolute top-6 right-6 z-10 bg-gray-100 p-2.5 rounded-full hover:bg-gray-200 transition-colors text-black"
                aria-label="Close modal"
              >
                <X size={20} strokeWidth={2.5} />
              </button>

              <div className="w-full md:w-1/2 bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover aspect-square md:aspect-auto mix-blend-multiply"
                />
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <div className="mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 block">
                    {product.category}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-black text-black mb-4 tracking-tighter leading-none">
                    {product.name}
                  </h2>
                  <p className="text-2xl font-black text-black">
                    ₹{product.price.toLocaleString('en-IN')}
                  </p>
                </div>

                <p className="text-gray-500 text-lg font-medium leading-relaxed mb-8">
                  {product.description}
                </p>

                <div className="space-y-4 mb-10 p-6 bg-gray-50 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-black"></div>
                    <span className="font-bold text-black uppercase tracking-wide text-sm">Material: {product.material}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                    <span className="font-bold text-black uppercase tracking-wide text-sm">Pro Grade Craftsmanship</span>
                  </div>
                </div>

                <button
                  onClick={handleOrder}
                  className="w-full bg-black text-white hover:bg-gray-900 py-5 rounded-full flex items-center justify-center gap-3 transition-transform hover:scale-[1.02] active:scale-[0.98] font-bold text-lg uppercase tracking-wide"
                >
                  <MessageCircle size={22} />
                  Order on WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
