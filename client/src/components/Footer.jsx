/**
 * Footer Component - Newsletter, links, contact, WhatsApp
 */
import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  Leaf, Mail, Phone, MapPin,
  Globe, Camera, AtSign, Play,
  MessageCircle, Send, Heart
} from 'lucide-react';
import logo from '../assets/logo.png';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <>
      <footer className="bg-gradient-to-b from-forest-900 to-forest-950 text-white">
        {/* Newsletter Banner */}
        <div className="bg-gradient-to-r from-forest-800 to-forest-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-heading text-2xl font-bold text-cream-200">
                  Stay Fresh with Our Newsletter
                </h3>
                <p className="text-forest-200 mt-1">
                  Get 10% off your first order + exclusive deals 🎉
                </p>
              </div>
              <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
                <div className="relative flex-1 md:w-72">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-forest-400" />
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-forest-300 outline-none focus:border-cream-400 focus:bg-white/15 transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-cream-200 text-forest-900 rounded-xl font-semibold hover:bg-cream-300 transition-all duration-300 flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  {subscribed ? 'Subscribed! ✓' : <><Send className="w-4 h-4" /> Subscribe</>}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-12 h-12 overflow-hidden flex items-center justify-center">
                  <img src={logo} alt="Nature's Choice Logo" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-bold text-cream-200">Nature&apos;s Choice</h4>
                  <p className="text-[10px] text-forest-400 uppercase tracking-wider">Premium Dryfruits</p>
                </div>
              </div>
              <p className="text-forest-300 text-sm leading-relaxed">
                India&apos;s finest premium dry fruits, sourced directly from the best farms worldwide. 
                Delivering nature&apos;s goodness to your doorstep since 2020.
              </p>
              <div className="flex gap-3 mt-5">
                {[Globe, Camera, AtSign, Play].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-cream-200 hover:text-forest-800 transition-all duration-300 text-forest-300">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading text-lg font-bold text-cream-200 mb-4">Quick Links</h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'Home', path: '/' },
                  { label: 'Shop All', path: '/shop' },
                  { label: 'About Us', path: '/about' },
                  { label: 'Contact', path: '/contact' },
                  { label: 'Admin Panel', path: '/admin/login' },
                ].map(link => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-forest-300 hover:text-cream-200 text-sm transition-colors duration-300 hover:translate-x-1 inline-block">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="font-heading text-lg font-bold text-cream-200 mb-4">Categories</h4>
              <ul className="space-y-2.5">
                {['Almonds', 'Cashews', 'Walnuts', 'Dates', 'Mixed Nuts', 'Seeds'].map(cat => (
                  <li key={cat}>
                    <Link to={`/shop?category=${cat}`} className="text-forest-300 hover:text-cream-200 text-sm transition-colors duration-300">
                      {cat}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-heading text-lg font-bold text-cream-200 mb-4">Contact Us</h4>
              <ul className="space-y-3.5">
                <li className="flex items-start gap-3 text-sm text-forest-300">
                  <MapPin className="w-4 h-4 mt-0.5 text-cream-400 shrink-0" />
                  <span>123 Dry Fruit Lane, Chandni Chowk, New Delhi - 110006</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-forest-300">
                  <Phone className="w-4 h-4 text-cream-400 shrink-0" />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-forest-300">
                  <Mail className="w-4 h-4 text-cream-400 shrink-0" />
                  <span>hello@dryfruitswala.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <p className="text-center text-sm text-forest-400">
              © {new Date().getFullYear()} Nature&apos;s Choice. Made with{' '}
              <Heart className="w-3.5 h-3.5 inline text-red-400 fill-red-400" /> in India. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919876543210?text=Hi! I'm interested in your dry fruits."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 hover:scale-110 transition-all duration-300 animate-float group"
      >
        <MessageCircle className="w-6 h-6 text-white" />
        <span className="absolute right-full mr-3 py-1.5 px-3 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </a>
    </>
  );
}
