import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../../data';
import { motion } from 'motion/react';

export function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'm interested in exploring your leather collection.")}`, '_blank');
  };

  return (
    <motion.button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:bg-[#20ba56] hover:shadow-[0_6px_20px_rgba(37,211,102,0.23)] transition-all flex items-center justify-center group"
      animate={{
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} className="group-hover:scale-110 transition-transform duration-300" />
    </motion.button>
  );
}
