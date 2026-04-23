/**
 * About Page - Brand story, mission, values
 */
import { Link } from 'react-router-dom';
import {
  Leaf, Heart, Award, Users, Globe, TrendingUp,
  ArrowRight, CheckCircle2, Sprout, Sun, Mountain
} from 'lucide-react';
import logo from '../assets/logo.png';

const values = [
  { icon: Sprout, title: 'Farm Fresh', desc: 'We source directly from organic farms across India, Afghanistan, Iran, and California — cutting out the middlemen.' },
  { icon: CheckCircle2, title: 'Quality Checked', desc: 'Every batch undergoes 3-stage quality testing for purity, freshness, and taste before it reaches you.' },
  { icon: Sun, title: 'Naturally Dried', desc: 'Our fruits are sun-dried or dehydrated naturally — no artificial chemicals, colors, or preservatives ever.' },
  { icon: Mountain, title: 'Sustainably Sourced', desc: 'We work with farming communities who practice sustainable agriculture, protecting the land for future generations.' },
];

const stats = [
  { value: '10,000+', label: 'Happy Customers', icon: Users },
  { value: '50+', label: 'Premium Varieties', icon: Award },
  { value: '15+', label: 'Sourcing Regions', icon: Globe },
  { value: '99%', label: 'Satisfaction Rate', icon: TrendingUp },
];

const timeline = [
  { year: '2020', title: 'The Seed Was Planted', desc: 'Started as a small home-based business selling almonds and cashews to friends and family.' },
  { year: '2021', title: 'Growing Roots', desc: 'Established direct partnerships with farms in Kashmir, Goa, and Afghanistan.' },
  { year: '2022', title: 'Branching Out', desc: 'Launched our online store and expanded to 50+ varieties of premium dry fruits and seeds.' },
  { year: '2023', title: 'Bearing Fruit', desc: 'Crossed 10,000 happy customers. Achieved organic certification for our entire product range.' },
  { year: '2024', title: 'Nationwide Reach', desc: 'Free delivery across India. Partnered with top nutritionists for curated health mixes.' },
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-950 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cream-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-forest-400/10 rounded-full blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full mb-6 overflow-hidden">
            <img src={logo} alt="Nature's Choice Logo" className="w-6 h-6 object-contain" />
            <span className="text-cream-200 text-sm font-medium">Our Story</span>
          </div>
          <h1 className="font-heading text-5xl sm:text-6xl font-bold text-cream-100 leading-tight">
            From Farm to Your
            <span className="block text-cream-300">Family Table</span>
          </h1>
          <p className="mt-6 text-lg text-forest-200 max-w-2xl mx-auto leading-relaxed">
            We believe everyone deserves access to pure, premium-quality dry fruits. That&apos;s why we go the extra mile — literally — to bring nature&apos;s finest straight from the farms to your doorstep.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-wood-500 font-semibold text-sm uppercase tracking-widest">Our Mission</span>
              <h2 className="font-heading text-4xl font-bold text-forest-900 mt-2 leading-tight">
                Making Premium Nutrition Accessible to Every Indian Home
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-forest-600 to-forest-400 mt-4 rounded-full"></div>
              <p className="mt-6 text-gray-600 leading-relaxed">
                At Nature&apos;s Choice, we&apos;re on a mission to transform how India consumes dry fruits. For too long, premium quality was synonymous with premium prices. We changed that by building direct relationships with farmers across the globe.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                By eliminating middlemen and handling everything from sourcing to packaging in-house, we deliver the freshest, highest-quality dry fruits at prices that make daily healthy snacking possible for every family.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link 
                  to="/shop" 
                  className="inline-flex items-center gap-2 px-6 py-3 bg-forest-800 text-white rounded-xl font-semibold hover:bg-forest-700 transition-all group"
                >
                  Explore Products
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  to="/contact" 
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-forest-800 text-forest-800 rounded-xl font-semibold hover:bg-forest-800 hover:text-white transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&h=750&fit=crop"
                  alt="Premium dry fruits selection"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border border-cream-200 max-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                  <span className="font-bold text-forest-800">100%</span>
                </div>
                <p className="text-xs text-gray-500">Natural & Chemical Free</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-forest-800 to-forest-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(stat => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-8 h-8 text-cream-300 mx-auto mb-3" />
                <div className="font-heading text-4xl font-bold text-cream-100">{stat.value}</div>
                <div className="text-sm text-forest-300 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-wood-500 font-semibold text-sm uppercase tracking-widest">What We Stand For</span>
            <h2 className="font-heading text-4xl font-bold text-forest-900 mt-2">Our Core Values</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-forest-600 to-forest-400 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <div key={val.title} className="bg-cream-50 rounded-2xl p-7 border border-cream-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group">
                <div className="w-14 h-14 bg-forest-100 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-forest-800 transition-colors duration-300">
                  <val.icon className="w-6 h-6 text-forest-700 group-hover:text-cream-200 transition-colors duration-300" />
                </div>
                <h3 className="font-heading text-lg font-bold text-forest-900 mb-2">{val.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-wood-500 font-semibold text-sm uppercase tracking-widest">Our Journey</span>
            <h2 className="font-heading text-4xl font-bold text-forest-900 mt-2">How We Grew</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-forest-600 to-forest-400 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-forest-200"></div>
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={item.year} className="relative pl-16">
                  <div className="absolute left-0 w-12 h-12 bg-forest-800 rounded-xl flex items-center justify-center text-cream-200 font-bold text-sm shadow-lg">
                    {item.year.slice(2)}
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream-200 hover:shadow-lg transition-shadow">
                    <span className="text-xs font-bold text-wood-500">{item.year}</span>
                    <h3 className="font-heading text-lg font-bold text-forest-900 mt-1">{item.title}</h3>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-wood-600 to-wood-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream-100">
            Join Our Growing Family
          </h2>
          <p className="mt-4 text-cream-300/80 max-w-xl mx-auto">
            Experience the Nature&apos;s Choice difference. Premium quality, honest pricing, and a commitment to your health.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/shop" className="px-8 py-3.5 bg-cream-200 text-forest-900 rounded-xl font-bold hover:bg-cream-300 transition-all">
              Start Shopping
            </Link>
            <Link to="/contact" className="px-8 py-3.5 border-2 border-cream-300/30 text-cream-200 rounded-xl font-semibold hover:bg-white/10 transition-all">
              Say Hello
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
