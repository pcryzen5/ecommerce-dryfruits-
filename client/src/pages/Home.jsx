/**
 * Home Page - DryfruitsWala Landing Page
 * Framer Motion animations, parallax hero, category grid, featured products,
 * editorial banner and testimonials.
 */
import { useEffect, useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Shield, Truck, Star, Package } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';

/* ── Static data ─────────────────────────────────────── */
const testimonials = [
  {
    name: 'Priya Mehta', city: 'Mumbai', rating: 5,
    text: "The Kashmiri saffron is genuinely unlike anything I've bought before. The aroma is intoxicating. I'll never go back to supermarket saffron.",
  },
  {
    name: 'Rohan Kapoor', city: 'Delhi', rating: 5,
    text: 'Ordered the W240 cashews and the Iranian pistachios. Both arrived fresh, well-sealed, and in beautiful packaging. Premium quality, worth every rupee.',
  },
  {
    name: 'Sunita Rao', city: 'Bengaluru', rating: 5,
    text: "I love the transparency — every product lists its origin clearly. The Medjool dates are the softest I've ever had.",
  },
];

const trust = [
  { icon: Leaf,    title: 'Source-Verified', desc: 'Every batch traced to its origin farm or cooperative' },
  { icon: Shield,  title: 'No Additives',    desc: 'Pure products. Zero sulphur, preservatives or artificial colours' },
  { icon: Truck,   title: 'Fresh Delivery',  desc: 'Vacuum-sealed and delivered in 2–4 business days' },
  { icon: Package, title: 'Eco Packaging',   desc: 'Kraft paper and compostable pouches — guilt-free unboxing' },
];

const heroImages = [
  'https://images.unsplash.com/photo-1571167366136-b57e97f6d3cc?w=800&q=80',
  'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=800&q=80',
  'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80',
  'https://images.unsplash.com/photo-1597380281541-d50b39b3b1a7?w=800&q=80',
];

const shopCategories = [
  { id: 'Almonds',      name: 'Premium Nuts',  desc: 'Cashews, almonds, pistachios',   img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&q=80' },
  { id: 'Dates',        name: 'Dry Fruits',    desc: 'Dates, apricots, figs & more',    img: 'https://images.unsplash.com/photo-1563411711237-8f1ec39e4e46?w=500&q=80' },
  { id: 'Seeds',        name: 'Seeds',         desc: 'Chia, pumpkin, flax & more',      img: 'https://images.unsplash.com/photo-1611930022073-84901b66b38e?w=500&q=80' },
  { id: 'Exotic Mixes', name: 'Exotic Mixes',  desc: 'Saffron, spices & gift sets',    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80' },
];

/* ── Component ───────────────────────────────────────── */
export default function Home() {
  const { products, fetchProducts, loading } = useProducts();

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Take top-rated products as "editor's picks"
  const featured = useMemo(
    () => [...products].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 4),
    [products]
  );

  // Parallax hero
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY       = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div className="min-h-screen">

      {/* ══ HERO ══════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden hero-gradient">

        {/* Parallax radial overlays */}
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 50%, #c8d98a 0%, transparent 60%), radial-gradient(circle at 80% 20%, #36846c 0%, transparent 50%)',
            }}
          />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left — Copy */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                className="provenance-chip mb-6 inline-block"
                style={{ backgroundColor: 'rgba(200,217,138,0.2)', color: '#c8d98a' }}
              >
                Farm-to-Table · Since 2018
              </span>

              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6">
                Nature's finest,<br />
                <em className="not-italic" style={{ color: '#c8d98a' }}>delivered pure.</em>
              </h1>

              <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-md">
                Premium dry fruits, exotic spices &amp; hand-picked nuts from the world's most celebrated growing regions — curated for those who know the difference.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-forest-800 font-bold text-sm rounded-organic hover:bg-cream-100 transition-all shadow-ambient-md"
                >
                  Explore Collection <ArrowRight size={16} />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-white/30 text-white font-semibold text-sm rounded-organic hover:bg-white/10 transition-all"
                >
                  Our Story
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-14 pt-8 border-t border-white/20">
                {[['2,400+', 'Happy Customers'], ['48', 'Products'], ['12', 'Countries']].map(([num, label]) => (
                  <div key={label}>
                    <div className="font-heading text-2xl font-bold text-white">{num}</div>
                    <div className="text-xs text-white/60 tracking-wide uppercase mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — Floating image grid */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:grid grid-cols-2 gap-4"
            >
              {heroImages.map((src, i) => (
                <motion.div
                  key={i}
                  animate={{ y: i % 2 === 0 ? [0, -10, 0] : [0, 10, 0] }}
                  transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                  className={`rounded-card overflow-hidden shadow-ambient-lg ${i === 0 || i === 3 ? 'mt-8' : ''}`}
                >
                  <img src={src} alt="" className="w-full h-44 object-cover" loading="lazy" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Wave bottom divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="w-full h-16">
            <path d="M0 80 Q360 0 720 40 Q1080 80 1440 20 L1440 80 Z" fill="#fbf9f6" />
          </svg>
        </div>
      </section>

      {/* ══ TRUST BAR ═════════════════════════════════════ */}
      <section style={{ backgroundColor: '#fbf9f6' }} className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {trust.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex flex-col items-start gap-3 p-5 rounded-card bg-surface-card shadow-card"
              >
                <div className="w-10 h-10 rounded-organic bg-primary-container flex items-center justify-center">
                  <Icon size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface mb-1">{title}</p>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CATEGORIES ════════════════════════════════════ */}
      <section style={{ backgroundColor: '#f6f3f2' }} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-xs font-semibold text-tertiary tracking-widest uppercase">Explore</span>
            <h2 className="font-heading text-4xl font-semibold text-on-surface mt-2">Shop by category</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {shopCategories.map(({ id, name, desc, img }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <Link
                  to={`/shop?category=${encodeURIComponent(id)}`}
                  className="group block rounded-xl overflow-hidden relative aspect-[4/5] shadow-ambient"
                >
                  <img
                    src={img}
                    alt={name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
                    style={{ transformOrigin: 'center' }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-heading text-xl font-bold text-white mb-1">{name}</h3>
                    <p className="text-xs text-white/70">{desc}</p>
                    <span className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-white group-hover:gap-2 transition-all">
                      Shop now <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FEATURED PRODUCTS ═════════════════════════════ */}
      <section style={{ backgroundColor: '#fbf9f6' }} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="text-xs font-semibold text-tertiary tracking-widest uppercase">Handpicked</span>
              <h2 className="font-heading text-4xl font-semibold text-on-surface mt-2">Editor's picks</h2>
            </motion.div>
            <Link to="/shop" className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="rounded-card bg-cream-100 h-72 animate-pulse" />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {featured.map((product, i) => (
                <motion.div
                  key={product._id || product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-center text-on-surface-variant py-12">No products found. Seed the database to see products here.</p>
          )}

          <div className="mt-10 text-center md:hidden">
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              View all products <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ EDITORIAL BANNER ══════════════════════════════ */}
      <section className="relative py-24 overflow-hidden hero-gradient">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(ellipse at 70% 50%, #c8d98a 0%, transparent 60%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span
                className="provenance-chip mb-5 inline-block"
                style={{ backgroundColor: 'rgba(200,217,138,0.2)', color: '#c8d98a' }}
              >
                Our Philosophy
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                We don't just sell food.<br />
                <em className="not-italic" style={{ color: '#c8d98a' }}>We curate stories.</em>
              </h2>
              <p className="text-base text-white/70 leading-relaxed mb-8">
                Every cashew, every thread of saffron, every sun-dried fig carries the story of a farmer, a harvest, and a tradition. We travel to the source so you don't have to guess.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/40 text-white font-semibold text-sm rounded-organic hover:bg-white/10 transition-all"
              >
                Read Our Story <ArrowRight size={15} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                'https://images.unsplash.com/photo-1574184984547-7a71b4614a48?w=400&q=80',
                'https://images.unsplash.com/photo-1592997571659-0b21ff64313b?w=400&q=80',
              ].map((src, i) => (
                <div key={i} className={`rounded-card overflow-hidden ${i === 1 ? 'mt-8' : ''}`}>
                  <img src={src} alt="" className="w-full h-52 object-cover" loading="lazy" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══════════════════════════════════ */}
      <section style={{ backgroundColor: '#f6f3f2' }} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-semibold text-tertiary tracking-widest uppercase">Reviews</span>
            <h2 className="font-heading text-4xl font-semibold text-on-surface mt-2">What our customers say</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, city, text, rating }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-surface-card rounded-xl p-7 shadow-card"
              >
                <div className="flex gap-0.5 mb-5">
                  {[...Array(rating)].map((_, j) => (
                    <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-on-surface leading-relaxed mb-6">"{text}"</p>
                <div>
                  <p className="text-sm font-bold text-on-surface">{name}</p>
                  <p className="text-xs text-on-surface-variant">{city}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}