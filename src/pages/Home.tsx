import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Droplets, Wind, Shield, Play, PlayCircle, Heart, MapPin } from "lucide-react";
import { FaInstagram, FaWhatsapp, FaYoutube, FaFacebook } from "react-icons/fa";
import { ProductCard } from "@/components/ui/ProductCard";
import { Accordion } from "@/components/ui/Accordion";
import { products, reviews, instagramFeed, customerReels, WHATSAPP_NUMBER } from "@/data";
import { FloatingCTA } from "@/components/ui/FloatingCTA";

export function Home() {
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <>
      {/* Traditional Eye-catching Hero Section */}
      <section className="relative min-h-screen bg-[var(--color-espresso)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero_artisan_stitching.png"
            alt="Leather artisan stitching handcrafted shoe"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay scale-105 transform origin-center animate-[pulse_20s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-espresso)] via-[var(--color-espresso)]/70 to-[var(--color-espresso)]/90 z-10" />
        </div>

        {/* Vintage Decorative Border */}
        <div className="absolute top-[100px] bottom-6 left-6 right-6 md:top-[120px] md:bottom-10 md:left-10 md:right-10 z-20 border border-[var(--color-gold)]/30 pointer-events-none flex flex-col justify-between p-4 hidden md:flex">
           <div className="flex justify-between">
              <div className="w-6 h-6 border-t-2 border-l-2 border-[var(--color-gold)]"></div>
              <div className="w-6 h-6 border-t-2 border-r-2 border-[var(--color-gold)]"></div>
           </div>
           <div className="flex justify-between">
              <div className="w-6 h-6 border-b-2 border-l-2 border-[var(--color-gold)]"></div>
              <div className="w-6 h-6 border-b-2 border-r-2 border-[var(--color-gold)]"></div>
           </div>
        </div>

        <div className="relative z-30 max-w-4xl w-full mx-auto px-6 text-center flex flex-col items-center pt-[80px]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <span className="font-sans text-[var(--color-gold)] text-xs md:text-sm tracking-[0.4em] uppercase mb-8 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-[var(--color-gold)]/50"></span>
              Established 1920
              <span className="w-12 h-[1px] bg-[var(--color-gold)]/50"></span>
            </span>

            <h1 className="font-serif text-[var(--color-paper-white)] text-5xl md:text-7xl lg:text-[100px] leading-[1.05] mb-8 font-medium tracking-tight">
              The Heritage <br className="hidden md:block"/> of Fine Leather.
            </h1>
            
            <p className="font-serif italic text-[var(--color-border)] text-xl md:text-2xl font-light leading-relaxed mb-12 max-w-2xl">
              "Masterfully handcrafted in Ambur using time-honored traditions, genuine full-grain hides, and uncompromising attention to detail."
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link to="/collections" className="bg-[var(--color-gold)] text-[var(--color-espresso)] px-12 py-5 font-sans text-xs tracking-[0.2em] uppercase font-bold hover:bg-[var(--color-paper-white)] transition-colors duration-500 w-full sm:w-auto text-center relative overflow-hidden group">
                <span className="relative z-10 transition-colors duration-500 group-hover:text-[var(--color-espresso)]">Discover The Collection</span>
                <div className="absolute inset-0 bg-[var(--color-paper-white)] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Instagram Community Section */}
      <section className="py-32 bg-[var(--color-primary-bg)] overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square md:aspect-[4/5] bg-[var(--color-paper-white)] p-4 shadow-2xl border border-[var(--color-border)] rotate-[-2deg] hover:rotate-0 transition-transform duration-700">
            <div className="w-full h-full relative overflow-hidden bg-[var(--color-espresso)]">
              <img src="/images/ig_masonry_1.png" alt="Instagram Showcase" className="w-full h-full object-cover opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full border-2 border-[var(--color-gold)] p-0.5">
                    <img src="/images/ambur_workshop.png" className="w-full h-full rounded-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-white font-sans font-bold text-sm">shoeplaza_ambur</h4>
                    <span className="text-white/80 font-sans text-xs">Ambur, India</span>
                  </div>
                </div>
                <p className="text-white font-sans text-sm mb-4">The rich patina of our executive wholecut oxfords. Hand-burnished by artisans who have practiced this craft for generations. 🤎👞✨ #LeatherCraft #AmburLeather</p>
                <div className="flex items-center gap-6 text-white">
                  <div className="flex items-center gap-2"><Heart size={20} className="fill-white" /> 4,592</div>
                  <div className="flex items-center gap-2"><FaWhatsapp size={20} /> 128</div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <span className="font-sans text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] mb-4 block flex items-center gap-2"><FaInstagram size={16}/> Social Commerce</span>
            <h2 className="font-serif text-5xl md:text-6xl text-[var(--color-espresso)] mb-8 leading-tight">Loved by 65,000+ Leather Enthusiasts.</h2>
            <p className="font-sans text-[var(--color-warm-gray)] text-lg leading-relaxed mb-12 max-w-xl">
              Every day we showcase handcrafted leather products, real customer stories, behind-the-scenes craftsmanship, and the latest arrivals directly from our Ambur workshop.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 border-y border-[var(--color-border)] py-8">
              <div>
                <h4 className="font-serif text-3xl text-[var(--color-espresso)] mb-1">65K+</h4>
                <span className="font-sans text-xs uppercase tracking-widest text-[var(--color-warm-gray)]">Followers</span>
              </div>
              <div>
                <h4 className="font-serif text-3xl text-[var(--color-espresso)] mb-1">3M+</h4>
                <span className="font-sans text-xs uppercase tracking-widest text-[var(--color-warm-gray)]">Reel Views</span>
              </div>
              <div>
                <h4 className="font-serif text-3xl text-[var(--color-espresso)] mb-1">100%</h4>
                <span className="font-sans text-xs uppercase tracking-widest text-[var(--color-warm-gray)]">Genuine</span>
              </div>
              <div>
                <h4 className="font-serif text-3xl text-[var(--color-espresso)] mb-1">4.9★</h4>
                <span className="font-sans text-xs uppercase tracking-widest text-[var(--color-warm-gray)]">Rating</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-[var(--color-espresso)] text-white px-8 py-4 font-sans text-xs tracking-widest uppercase hover:bg-[var(--color-gold)] transition-colors">
                <FaInstagram size={18} /> Follow on Instagram
              </a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 border border-[var(--color-border)] text-[var(--color-espresso)] px-8 py-4 font-sans text-xs tracking-widest uppercase hover:bg-[var(--color-paper-white)] transition-colors">
                <FaWhatsapp size={18} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Reel Banner */}
      <section className="bg-[var(--color-gold)] text-[var(--color-espresso)] border-y border-[var(--color-espresso)]/20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/macro_leather_texture.png')] mix-blend-overlay"></div>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-[var(--color-espresso)] flex items-center justify-center text-white shrink-0 animate-pulse">
              <PlayCircle size={32} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-medium mb-1">🎥 Daily Leather Stories</h3>
              <p className="font-sans text-sm md:text-base font-medium opacity-80">See new handcrafted shoes, belts, and bags dropped every single day.</p>
            </div>
          </div>
          <button className="whitespace-nowrap border-2 border-[var(--color-espresso)] px-8 py-3 font-sans text-xs tracking-[0.2em] uppercase font-bold hover:bg-[var(--color-espresso)] hover:text-white transition-colors">
            Watch Today's Reel
          </button>
        </div>
      </section>

      {/* Edge-to-Edge Categories (Image Request) */}
      <section className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 h-auto md:h-[85vh]">
          {[
            { title: "Shoes", img: "/images/shoes_oxford.png" },
            { title: "Bags", img: "/images/leather_duffle_bag.png" },
            { title: "Accessories", img: "/images/leather_wallet.png" },
          ].map((col, i) => (
            <Link to="/collections" key={i} className="relative group block w-full h-[50vh] md:h-full overflow-hidden">
              <img src={col.img} alt={col.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-[0.16,1,0.3,1] group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-700"></div>
              <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-10 flex items-center gap-2 text-white font-sans font-black uppercase tracking-[0.15em] text-xl md:text-2xl drop-shadow-lg">
                {col.title} <ArrowRight size={24} strokeWidth={3} className="transform group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Leather Categories */}
      <section className="py-32 bg-[var(--color-paper-white)] border-y border-[var(--color-border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)]">The Leather Categories</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {["Shoes", "Belts", "Wallets", "Laptop Bags", "Travel Bags", "Office Bags", "Passport Holders", "Card Holders", "Accessories"].map((category, i) => (
              <Link to="/collections" key={i} className="group flex flex-col items-center justify-center p-8 bg-[var(--color-primary-bg)] border border-[var(--color-border)] hover:border-[var(--color-leather)] transition-colors">
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-warm-gray)] group-hover:text-[var(--color-espresso)] transition-colors text-center">{category}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Craftsmanship */}
      <section className="py-32 bg-[var(--color-paper-white)] border-t border-[var(--color-border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-24">
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)] mb-4">Our Craftsmanship</h2>
            <p className="font-sans text-[var(--color-warm-gray)] text-lg max-w-2xl mx-auto">Every piece is a testament to the decades of heritage and skill passed down through generations of Ambur artisans.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { num: "01", title: "Selecting Premium Leather", desc: "We source only full-grain hides, ensuring natural texture and durability that ages beautifully." },
              { num: "02", title: "Hand Cutting", desc: "Each pattern is precisely cut by hand to maintain the integrity of the leather grain." },
              { num: "03", title: "Traditional Stitching", desc: "Using wax-coated threads and traditional awls for seams that withstand a lifetime of use." },
              { num: "04", title: "Quality Inspection", desc: "Rigorous inspection of burnishing, patina, and hardware before it leaves the atelier." }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <span className="font-serif text-6xl text-[var(--color-border)] mb-8">{step.num}</span>
                <h3 className="font-sans text-lg font-medium tracking-wide uppercase text-[var(--color-espresso)] mb-4">{step.title}</h3>
                <p className="font-sans text-[var(--color-warm-gray)] text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Behind the Workshop */}
      <section className="bg-[var(--color-primary-bg)] border-y border-[var(--color-border)]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative h-[600px] lg:h-auto">
            <img src="/images/ambur_workshop.png" alt="Behind the Workshop" className="w-full h-full object-cover filter grayscale sepia-[.3]" />
          </div>
          <div className="p-12 md:p-24 lg:p-32 flex flex-col justify-center">
            <span className="font-sans text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] mb-4 block">Documentary</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)] mb-8">Behind the Workshop.</h2>
            <p className="font-sans text-[var(--color-warm-gray)] text-sm leading-relaxed mb-8">
              No polished ads. No mass production. Just real artisans, real stitching, and real leather. We believe in transparency and showcase our daily process directly from our Ambur atelier.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-12">
               <div>
                  <h4 className="font-sans font-bold text-sm text-[var(--color-espresso)] uppercase mb-2">Real Artisans</h4>
                  <p className="font-sans text-xs text-[var(--color-warm-gray)] leading-relaxed">Generations of leatherworking knowledge poured into every cut.</p>
               </div>
               <div>
                  <h4 className="font-sans font-bold text-sm text-[var(--color-espresso)] uppercase mb-2">Raw Materials</h4>
                  <p className="font-sans text-xs text-[var(--color-warm-gray)] leading-relaxed">We show you exactly which hides we select and why.</p>
               </div>
            </div>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-fit border-b border-[var(--color-espresso)] pb-1 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-espresso)] hover:text-[var(--color-gold)] hover:border-[var(--color-gold)] transition-colors">
              Watch Our Stories
            </a>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-32 bg-[var(--color-paper-white)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="font-sans text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] mb-4 block">Daily New Arrivals</span>
              <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)]">Today's Instagram Drop</h2>
            </div>
            <Link to="/collections" className="hidden md:flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-leather)] hover:text-[var(--color-espresso)] transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map(product => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop the Reel Feature */}
      <section className="bg-[var(--color-primary-bg)] border-y border-[var(--color-border)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative aspect-[4/5] lg:aspect-auto lg:h-[700px] flex items-center justify-center bg-black overflow-hidden group cursor-pointer">
            <img src="/images/shoes_chelsea.png" alt="Chelsea Boot Reel" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>
            <div className="relative z-10 w-20 h-20 rounded-full border border-white/30 bg-black/30 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[var(--color-gold)] group-hover:border-[var(--color-gold)] transition-colors">
              <Play size={32} className="ml-2" />
            </div>
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
              <div>
                <span className="bg-[var(--color-gold)] text-[var(--color-espresso)] text-[9px] uppercase tracking-widest font-bold px-3 py-1 mb-3 inline-block">Featured Reel</span>
                <p className="text-white font-sans text-sm max-w-sm">Watch how the heritage chelsea boot develops a rich patina after 3 months of wear. #ChelseaBoots #AmburCraft</p>
              </div>
              <div className="flex flex-col items-center gap-4 text-white">
                <div className="flex flex-col items-center gap-1"><Heart size={24} className="fill-white" /><span className="text-xs">12K</span></div>
                <div className="flex flex-col items-center gap-1"><FaWhatsapp size={24} /><span className="text-xs">342</span></div>
              </div>
            </div>
          </div>
          <div className="p-12 md:p-24 lg:p-32 flex flex-col justify-center bg-[var(--color-paper-white)]">
            <span className="font-sans text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] mb-4 block flex items-center gap-2"><FaInstagram size={16}/> Shop The Reel</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)] mb-8">Heritage Goodyear Chelsea Boot</h2>
            <p className="font-sans text-[var(--color-warm-gray)] text-sm leading-relaxed mb-8">
              The exact pair featured in today's reel. Rugged elegance forged with vegetable-tanned pull-up leather, elastic side goring, and a heavy-duty stacked leather heel.
            </p>
            <div className="flex items-center gap-6 mb-12">
              <span className="font-sans text-[var(--color-espresso)] text-2xl font-medium tracking-wide">₹21,000</span>
              <span className="font-sans text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] px-3 py-1 border border-[var(--color-gold)]">In Stock</span>
            </div>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello,%0AI'm interested in the Heritage Chelsea Boot featured in today's reel.`} target="_blank" rel="noreferrer" className="w-full bg-[var(--color-espresso)] text-[var(--color-paper-white)] py-5 font-sans text-xs uppercase tracking-[0.2em] font-bold hover:bg-[var(--color-gold)] transition-colors flex justify-center items-center gap-3">
              <FaWhatsapp size={18} /> Order This on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Instagram Feed Masonry */}
      <section className="py-32 bg-[var(--color-paper-white)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="font-sans text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] mb-4 block flex items-center gap-2"><FaInstagram size={16}/> @shoeplaza_ambur</span>
              <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)]">Join The Community</h2>
            </div>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hidden md:flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-leather)] hover:text-[var(--color-espresso)] transition-colors">
              Follow Us <ArrowRight size={16} />
            </a>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {instagramFeed.map(post => (
              <div key={post.id} className="relative group overflow-hidden break-inside-avoid border border-[var(--color-border)]/50 bg-[var(--color-primary-bg)] cursor-pointer">
                <img src={post.image} alt="Instagram Post" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white backdrop-blur-[2px]">
                  {post.isVideo && <Play size={32} className="absolute top-4 right-4" />}
                  <div className="flex items-center gap-2 font-sans font-bold"><Heart size={20} className="fill-white" /> {post.likes}</div>
                  <div className="flex items-center gap-2 font-sans font-bold"><FaWhatsapp size={20} /> {post.comments}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Material Quality */}
      <section className="bg-[var(--color-espresso)] text-[var(--color-paper-white)]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-12 md:p-24 lg:p-32 flex flex-col justify-center">
            <h2 className="font-serif text-4xl md:text-5xl mb-12">Uncompromising Quality.</h2>
            <ul className="space-y-6 font-sans text-sm text-[var(--color-border)] tracking-wide">
              <li className="flex items-start gap-4">
                <CheckCircle2 className="text-[var(--color-gold)] shrink-0 mt-0.5" size={18} />
                <span><strong className="text-white font-medium">Full Grain Leather:</strong> The top layer of the hide, ensuring maximum durability and natural grain.</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="text-[var(--color-gold)] shrink-0 mt-0.5" size={18} />
                <span><strong className="text-white font-medium">Vegetable Tanned:</strong> An organic process that develops a rich, unique patina over time.</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="text-[var(--color-gold)] shrink-0 mt-0.5" size={18} />
                <span><strong className="text-white font-medium">Premium Hardware:</strong> Solid brass and copper fittings for lifetime durability.</span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="text-[var(--color-gold)] shrink-0 mt-0.5" size={18} />
                <span><strong className="text-white font-medium">Hand Stitching:</strong> Ensures tension and structural integrity far superior to machine stitches.</span>
              </li>
            </ul>
          </div>
          <div className="relative h-[400px] lg:h-auto">
            <img src="/images/macro_leather_texture.png" alt="Macro leather texture" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Leather Care Guide */}
      <section className="py-32 bg-[var(--color-primary-bg)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)] mb-16">Leather Care Guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Droplets, title: "Cleaning", desc: "Use a damp cloth and mild leather cleaner to remove dust and dirt gently." },
              { icon: Wind, title: "Conditioning", desc: "Apply a natural wax or balm every few months to keep the leather supple." },
              { icon: Shield, title: "Protection", desc: "Store in a cool, dry place away from direct sunlight using the provided dust bag." },
            ].map((guide, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full border border-[var(--color-border)] flex items-center justify-center mb-6 text-[var(--color-leather)]">
                  <guide.icon size={32} strokeWidth={1} />
                </div>
                <h3 className="font-sans text-sm uppercase tracking-widest text-[var(--color-espresso)] font-semibold mb-4">{guide.title}</h3>
                <p className="font-sans text-[var(--color-warm-gray)] text-sm leading-relaxed max-w-xs">{guide.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Journey Timeline */}
      <section className="py-32 bg-[var(--color-primary-bg)] border-y border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)] mb-16">The Journey to 65K+</h2>
          <div className="flex flex-col items-center">
            <div className="w-[1px] h-16 bg-[var(--color-gold)] mb-6"></div>
            <span className="font-serif text-2xl text-[var(--color-espresso)] mb-6">Started in Ambur</span>
            
            <div className="w-[1px] h-16 bg-gradient-to-b from-[var(--color-gold)] to-[var(--color-espresso)] mb-6"></div>
            <span className="font-serif text-3xl text-[var(--color-espresso)] mb-6">100 Followers</span>
            
            <div className="w-[1px] h-16 bg-[var(--color-espresso)] mb-6"></div>
            <span className="font-serif text-4xl text-[var(--color-espresso)] mb-6">10K Community</span>
            
            <div className="w-[1px] h-16 bg-[var(--color-espresso)] mb-6"></div>
            <span className="font-serif text-5xl text-[var(--color-espresso)] mb-6">50K+</span>
            
            <div className="w-[1px] h-16 bg-gradient-to-b from-[var(--color-espresso)] to-[var(--color-gold)] mb-6"></div>
            <div className="w-20 h-20 rounded-full border-4 border-[var(--color-gold)] flex items-center justify-center bg-[var(--color-paper-white)] shadow-[0_0_30px_rgba(212,175,55,0.3)]">
              <span className="font-serif text-xl font-bold text-[var(--color-gold)]">65K+</span>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section (Socials & WhatsApp) */}
      <section className="py-32 bg-[var(--color-paper-white)] border-y border-[var(--color-border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="font-sans text-[var(--color-gold)] text-xs uppercase tracking-[0.2em] mb-4 block">Connect With Us</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)] mb-8">Join Our Community.</h2>
            <p className="font-sans text-[var(--color-warm-gray)] text-sm leading-relaxed max-w-md mb-12">
              Order directly on WhatsApp, watch our latest YouTube shorts, or join our Facebook group for exclusive leather drops.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-6 border border-[var(--color-border)] hover:border-[var(--color-gold)] transition-colors group">
                <FaInstagram size={24} className="text-[var(--color-espresso)] group-hover:text-[var(--color-gold)] transition-colors" />
                <span className="font-sans text-xs uppercase tracking-widest font-bold">Instagram</span>
              </a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-6 border border-[var(--color-border)] hover:border-[#25D366] transition-colors group">
                <FaWhatsapp size={24} className="text-[var(--color-espresso)] group-hover:text-[#25D366] transition-colors" />
                <span className="font-sans text-xs uppercase tracking-widest font-bold">WhatsApp</span>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-6 border border-[var(--color-border)] hover:border-[#FF0000] transition-colors group">
                <FaYoutube size={24} className="text-[var(--color-espresso)] group-hover:text-[#FF0000] transition-colors" />
                <span className="font-sans text-xs uppercase tracking-widest font-bold">YouTube Shorts</span>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-6 border border-[var(--color-border)] hover:border-[#1877F2] transition-colors group">
                <FaFacebook size={24} className="text-[var(--color-espresso)] group-hover:text-[#1877F2] transition-colors" />
                <span className="font-sans text-xs uppercase tracking-widest font-bold">Facebook Group</span>
              </a>
            </div>
          </div>
          <div className="flex items-center justify-center p-12 bg-[var(--color-primary-bg)] border border-[var(--color-border)]">
             <div className="grid grid-cols-2 gap-12 w-full text-center">
                <div>
                  <h4 className="font-serif text-5xl text-[var(--color-gold)] mb-2">65K+</h4>
                  <span className="font-sans text-xs uppercase tracking-widest text-[var(--color-espresso)] font-bold">Followers</span>
                </div>
                <div>
                  <h4 className="font-serif text-5xl text-[var(--color-gold)] mb-2">12M+</h4>
                  <span className="font-sans text-xs uppercase tracking-widest text-[var(--color-espresso)] font-bold">Views</span>
                </div>
                <div>
                  <h4 className="font-serif text-5xl text-[var(--color-gold)] mb-2">18K+</h4>
                  <span className="font-sans text-xs uppercase tracking-widest text-[var(--color-espresso)] font-bold">Happy Customers</span>
                </div>
                <div>
                  <h4 className="font-serif text-5xl text-[var(--color-gold)] mb-2">100%</h4>
                  <span className="font-sans text-xs uppercase tracking-widest text-[var(--color-espresso)] font-bold">Genuine Leather</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Customer Reel Showcase */}
      <section className="py-32 bg-[var(--color-espresso)] text-[var(--color-paper-white)] border-y border-[var(--color-border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-4">Loved by 18,000+ Customers</h2>
            <p className="font-sans text-[var(--color-border)] text-sm tracking-wide">Real unboxings and reviews from our Instagram community.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {customerReels.map((reel) => (
              <div key={reel.id} className="flex flex-col group cursor-pointer">
                <div className="relative aspect-[9/16] bg-[var(--color-primary-bg)] mb-6 overflow-hidden border border-[var(--color-border)]/20">
                  <img src={reel.thumbnail} alt={reel.customerName} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/20 group-hover:bg-[var(--color-gold)] group-hover:border-[var(--color-gold)] transition-colors">
                      <Play size={24} className="ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-white drop-shadow-md">
                    <MapPin size={14} /> {reel.location}
                  </div>
                </div>
                <div className="flex flex-col flex-grow">
                  <div className="flex text-[var(--color-gold)] mb-3 gap-1">
                    {[1,2,3,4,5].map(star => <span key={star}>★</span>)}
                  </div>
                  <p className="font-serif text-xl leading-relaxed mb-4 flex-grow italic text-[var(--color-paper-white)]/90">
                    {reel.quote}
                  </p>
                  <div className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-warm-gray)]">
                    — {reel.customerName}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leather Journal */}
      <section className="py-32 bg-[var(--color-primary-bg)] border-b border-[var(--color-border)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-end mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-espresso)]">Leather Journal</h2>
            <Link to="/journal" className="hidden md:flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-leather)] hover:text-[var(--color-espresso)] transition-colors">
              Read All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Choosing Genuine Leather", img: "/images/macro_leather_texture.png", category: "Guide" },
              { title: "How Ambur Became Famous", img: "/images/ambur_workshop.png", category: "Heritage" },
              { title: "Travel With Leather", img: "/images/journal_travel.png", category: "Lifestyle" },
            ].map((article, i) => (
              <Link to="/journal" key={i} className="group block">
                <div className="relative aspect-[3/2] overflow-hidden bg-[var(--color-paper-white)] mb-6">
                  <img src={article.img} alt={article.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                </div>
                <span className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-gold)] mb-2 block">{article.category}</span>
                <h3 className="font-serif text-2xl text-[var(--color-espresso)] group-hover:text-[var(--color-leather)] transition-colors">{article.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 bg-[var(--color-espresso)] text-[var(--color-paper-white)] text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Join Our Leather Community</h2>
          <p className="font-sans text-[var(--color-border)] text-sm leading-relaxed mb-10">
            Receive craftsmanship stories, leather care tips, and exclusive product releases.
          </p>
          <form className="flex flex-col sm:flex-row border-b border-[var(--color-walnut)] pb-2 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-transparent border-none outline-none flex-grow font-sans text-sm text-[var(--color-paper-white)] placeholder:text-[var(--color-warm-gray)] py-2"
              required
            />
            <button type="submit" className="font-sans text-xs uppercase tracking-widest text-[var(--color-gold)] hover:text-[var(--color-paper-white)] transition-colors py-2 sm:py-0">
              Subscribe
            </button>
          </form>
        </div>
      </section>
      <FloatingCTA />
    </>
  );
}
