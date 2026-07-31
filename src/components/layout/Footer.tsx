import { Link } from "react-router-dom";
import { Globe, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-espresso)] text-[var(--color-paper-white)] pt-32 pb-12 border-t border-[var(--color-walnut)]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-2">
            <Link to="/" className="font-serif text-3xl tracking-wide mb-6 inline-block">
              Ambur Heritage
            </Link>
            <p className="font-sans text-[var(--color-border)] text-sm leading-relaxed max-w-sm mb-8">
              Handcrafted full-grain leather footwear, bags, and luxury accessories made in Ambur, India.
            </p>
            <div className="flex gap-6 text-[var(--color-gold)]">
              <a href="#" className="hover:text-[var(--color-paper-white)] transition-colors"><Globe size={20} strokeWidth={1} /></a>
              <a href="#" className="hover:text-[var(--color-paper-white)] transition-colors"><Mail size={20} strokeWidth={1} /></a>
              <a href="#" className="hover:text-[var(--color-paper-white)] transition-colors"><Phone size={20} strokeWidth={1} /></a>
              <a href="#" className="hover:text-[var(--color-paper-white)] transition-colors"><MapPin size={20} strokeWidth={1} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] mb-8 text-[var(--color-gold)]">Collections</h4>
            <ul className="space-y-4">
              <li><Link to="/collections" className="font-sans text-sm text-[var(--color-border)] hover:text-[var(--color-paper-white)] transition-colors">Men's Footwear</Link></li>
              <li><Link to="/collections" className="font-sans text-sm text-[var(--color-border)] hover:text-[var(--color-paper-white)] transition-colors">Women's Footwear</Link></li>
              <li><Link to="/collections" className="font-sans text-sm text-[var(--color-border)] hover:text-[var(--color-paper-white)] transition-colors">Travel Bags</Link></li>
              <li><Link to="/collections" className="font-sans text-sm text-[var(--color-border)] hover:text-[var(--color-paper-white)] transition-colors">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] mb-8 text-[var(--color-gold)]">Maison</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="font-sans text-sm text-[var(--color-border)] hover:text-[var(--color-paper-white)] transition-colors">Our Story</Link></li>
              <li><Link to="/craftsmanship" className="font-sans text-sm text-[var(--color-border)] hover:text-[var(--color-paper-white)] transition-colors">Craftsmanship</Link></li>
              <li><Link to="/journal" className="font-sans text-sm text-[var(--color-border)] hover:text-[var(--color-paper-white)] transition-colors">Leather Journal</Link></li>
              <li><Link to="/contact" className="font-sans text-sm text-[var(--color-border)] hover:text-[var(--color-paper-white)] transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--color-walnut)] flex flex-col md:flex-row justify-between items-center gap-6 font-sans text-xs text-[var(--color-warm-gray)]">
          <div>
            <span>&copy; {currentYear} Ambur Heritage Leather. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-[var(--color-paper-white)] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[var(--color-paper-white)] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
