"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

export function Accordion({ items }: { items: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full border-t border-[var(--color-border)]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="border-b border-[var(--color-border)]">
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between py-6 text-left group"
            >
              <span className={`font-serif text-xl md:text-2xl transition-colors duration-300 ${isOpen ? "text-[var(--color-leather)]" : "text-[var(--color-espresso)] group-hover:text-[var(--color-leather)]"}`}>
                {item.question}
              </span>
              <div className="text-[var(--color-warm-gray)] transition-transform duration-300">
                {isOpen ? <Minus size={20} strokeWidth={1} /> : <Plus size={20} strokeWidth={1} />}
              </div>
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="font-sans text-[var(--color-warm-gray)] text-sm leading-relaxed pb-6 pr-12">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
