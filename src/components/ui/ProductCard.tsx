import { Product } from '../../types';
import { motion } from 'motion/react';
import { Heart, PlaySquare } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { WHATSAPP_NUMBER } from '../../data';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const text = encodeURIComponent(`Hello,\nI'm interested in this leather product.\n\nProduct: ${product.name}\nColor: Brown\nSize: Standard\n\nCan you share more pictures?`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <motion.div
      className="group cursor-pointer flex flex-col bg-[var(--color-paper-white)] border border-[var(--color-border)] overflow-hidden transition-all duration-500 hover:shadow-xl relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative overflow-hidden aspect-[4/5] bg-[var(--color-primary-bg)]">
        {/* Badges - Top Left */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.isBestSeller && (
            <span className="bg-[var(--color-espresso)] text-[var(--color-paper-white)] text-[9px] font-sans font-medium uppercase tracking-[0.15em] px-3 py-1.5">
              Best Seller
            </span>
          )}
          {product.isNew && (
            <span className="bg-[var(--color-gold)] text-[var(--color-paper-white)] text-[9px] font-sans font-medium uppercase tracking-[0.15em] px-3 py-1.5">
              New Arrival
            </span>
          )}
        </div>

        {/* Wishlist - Top Right */}
        <button className="absolute top-4 right-4 z-10 w-9 h-9 bg-[var(--color-paper-white)] flex items-center justify-center text-[var(--color-espresso)] hover:bg-[var(--color-primary-bg)] hover:scale-110 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 border border-[var(--color-border)]" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
          <Heart size={16} strokeWidth={1} />
        </button>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 ease-[0.16,1,0.3,1] group-hover:scale-110"
        />

        {/* WhatsApp & Video Buttons - Slide Up */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] z-20 flex flex-col gap-2">
          <button 
            onClick={handleWhatsAppClick}
            className="w-full bg-[var(--color-espresso)]/90 backdrop-blur-md text-[var(--color-paper-white)] py-3 text-[11px] font-sans font-medium uppercase tracking-[0.15em] hover:bg-[var(--color-gold)] transition-colors flex items-center justify-center gap-2"
          >
            <FaWhatsapp size={16} /> Order on WhatsApp
          </button>
          <button 
            onClick={handleWhatsAppClick}
            className="w-full bg-[var(--color-paper-white)]/90 backdrop-blur-md text-[var(--color-espresso)] py-3 text-[11px] font-sans font-medium uppercase tracking-[0.15em] hover:bg-white transition-colors flex items-center justify-center gap-2 border border-[var(--color-border)]"
          >
            <PlaySquare size={16} /> Request Product Video
          </button>
        </div>
      </div>

      <div className="flex flex-col p-6">
        <h3 className="font-serif text-2xl text-[var(--color-espresso)] mb-2">{product.name}</h3>
        <p className="font-sans text-[var(--color-warm-gray)] text-xs uppercase tracking-[0.2em] mb-4">{product.category}</p>
        <div className="flex items-center gap-4">
          <span className="font-sans text-[var(--color-espresso)] font-semibold tracking-wide">₹{product.price.toLocaleString('en-IN')}</span>
          {product.isBestSeller && <span className="font-sans text-[var(--color-warm-gray)] text-sm line-through tracking-wide">₹{(product.price * 1.2).toLocaleString('en-IN')}</span>}
        </div>
      </div>
    </motion.div>
  );
}
