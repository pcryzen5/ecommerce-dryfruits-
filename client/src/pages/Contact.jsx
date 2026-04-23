/**
 * Contact Page - Form with validation, map placeholder, WhatsApp
 */
import { useState } from 'react';
import {
  Mail, Phone, MapPin, Clock, MessageCircle,
  Send, CheckCircle, ArrowRight
} from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { submitContact } from '../services/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email format';
    if (form.phone && !/^[0-9]{10}$/.test(form.phone.replace(/\s/g, ''))) newErrors.phone = 'Enter a valid 10-digit phone number';
    if (!form.message.trim()) newErrors.message = 'Message is required';
    else if (form.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await submitContact(form);
      setSuccess(true);
      setForm({ name: '', email: '', phone: '', message: '' });
      setErrors({});
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || 'Something went wrong. Please try again.' });
    }
    setLoading(false);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      lines: ['123 Dry Fruit Lane', 'Chandni Chowk, Old Delhi', 'New Delhi - 110006'],
      color: 'text-blue-600 bg-blue-50',
    },
    {
      icon: Phone,
      title: 'Call Us',
      lines: ['+91 98765 43210', '+91 11 2345 6789'],
      color: 'text-green-600 bg-green-50',
    },
    {
      icon: Mail,
      title: 'Email Us',
      lines: ['hello@natureschoice.com', 'support@natureschoice.com'],
      color: 'text-purple-600 bg-purple-50',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      lines: ['Mon - Sat: 9AM - 8PM', 'Sunday: 10AM - 6PM'],
      color: 'text-amber-600 bg-amber-50',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-forest-900 to-forest-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-heading text-5xl font-bold text-cream-100">Get in Touch</h1>
          <p className="mt-4 text-lg text-forest-200 max-w-xl mx-auto">
            Have a question, feedback, or bulk order inquiry? We&apos;d love to hear from you. Our team responds within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 -mt-20">
            {contactInfo.map(info => (
              <div key={info.title} className="bg-white rounded-2xl p-6 shadow-lg border border-cream-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className={`w-12 h-12 ${info.color} rounded-xl flex items-center justify-center mb-4`}>
                  <info.icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-forest-900 mb-2">{info.title}</h3>
                {info.lines.map((line, i) => (
                  <p key={i} className="text-sm text-gray-500">{line}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-cream-200">
              <h2 className="font-heading text-3xl font-bold text-forest-900 mb-2">Send Us a Message</h2>
              <p className="text-gray-500 mb-8">Fill in the form and we&apos;ll get back to you shortly.</p>

              {success ? (
                <div className="text-center py-12 animate-fade-in-up">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-forest-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-500 mb-6">Thank you for reaching out. We&apos;ll respond within 24 hours.</p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2.5 bg-forest-800 text-white rounded-xl font-medium hover:bg-forest-700 transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Input
                      label="Full Name *"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                      error={errors.name}
                    />
                    <Input
                      label="Email Address *"
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                      error={errors.email}
                    />
                  </div>
                  <Input
                    label="Phone Number"
                    type="tel"
                    placeholder="9876543210"
                    value={form.phone}
                    onChange={(e) => setForm(prev => ({ ...prev, phone: e.target.value }))}
                    error={errors.phone}
                  />
                  <Input
                    label="Message *"
                    type="textarea"
                    placeholder="Tell us how we can help you..."
                    value={form.message}
                    onChange={(e) => setForm(prev => ({ ...prev, message: e.target.value }))}
                    error={errors.message}
                  />
                  {errors.submit && (
                    <p className="text-sm text-red-500 bg-red-50 p-3 rounded-xl">{errors.submit}</p>
                  )}
                  <Button type="submit" size="lg" loading={loading} className="w-full">
                    <Send className="w-4 h-4" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>

            {/* Map + WhatsApp */}
            <div className="space-y-6">
              {/* Map Placeholder */}
              <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-cream-200 h-80 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-forest-100 to-cream-200 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-forest-600 mx-auto mb-3 animate-float" />
                    <h3 className="font-heading text-lg font-bold text-forest-800">Our Location</h3>
                    <p className="text-sm text-gray-500 mt-1">Chandni Chowk, Old Delhi</p>
                    <a
                      href="https://maps.google.com/?q=Chandni+Chowk+Delhi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-forest-700 font-semibold mt-3 hover:text-forest-500 transition-colors"
                    >
                      Open in Google Maps <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-3xl p-8 text-white">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
                    <MessageCircle className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold mb-1">Chat on WhatsApp</h3>
                    <p className="text-green-100 text-sm mb-4">
                      Get instant replies! Chat with us on WhatsApp for quick queries, bulk orders, or custom gift hampers.
                    </p>
                    <a
                      href="https://wa.me/919876543210?text=Hi! I'm interested in your dry fruits."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-white text-green-700 rounded-xl font-bold hover:bg-green-50 transition-all shadow-lg"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Start Chat — +91 98765 43210
                    </a>
                  </div>
                </div>
              </div>

              {/* FAQ Teaser */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-cream-200">
                <h3 className="font-heading text-lg font-bold text-forest-900 mb-4">Frequently Asked</h3>
                <div className="space-y-3">
                  {[
                    { q: 'Do you offer bulk/wholesale pricing?', a: 'Yes! Contact us for orders above 5kg for special rates.' },
                    { q: 'What is your return policy?', a: 'We offer hassle-free returns within 7 days of delivery.' },
                    { q: 'Do you ship across India?', a: 'Yes, we deliver to all pincodes. Free shipping on orders above ₹999.' },
                  ].map(faq => (
                    <details key={faq.q} className="group">
                      <summary className="flex items-center justify-between cursor-pointer py-2 text-sm font-medium text-forest-800 hover:text-forest-600 transition-colors">
                        {faq.q}
                        <ArrowRight className="w-3.5 h-3.5 group-open:rotate-90 transition-transform" />
                      </summary>
                      <p className="text-sm text-gray-500 pb-2 pl-1">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
