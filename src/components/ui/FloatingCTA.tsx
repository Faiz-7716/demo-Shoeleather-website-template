import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export function FloatingCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
      className="fixed bottom-6 right-6 z-50 group cursor-pointer"
    >
      <div className="bg-[var(--color-espresso)] text-[var(--color-paper-white)] p-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-[var(--color-border)] hover:bg-[var(--color-gold)] transition-colors duration-300 pr-5">
        <div className="w-10 h-10 rounded-xl bg-[var(--color-paper-white)] text-[var(--color-espresso)] flex items-center justify-center shrink-0">
          <Play size={18} className="ml-1" />
        </div>
        <div className="flex flex-col">
          <span className="font-sans text-xs uppercase tracking-widest font-bold">See Today's Reel</span>
          <span className="font-sans text-[10px] text-[var(--color-warm-gray)] group-hover:text-[var(--color-espresso)] transition-colors">65K Followers</span>
        </div>
      </div>
    </motion.div>
  );
}
