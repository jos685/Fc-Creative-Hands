'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Globe, Share2, Radio, Rss, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const socialLinks = [
    { icon: Globe, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: Share2, href: '#', label: 'Twitter / X', color: 'hover:bg-sky-500' },
    { icon: Radio, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
    { icon: Rss, href: '#', label: 'YouTube', color: 'hover:bg-red-600' },
  ];

  return (
    <main className="min-h-screen bg-gray-900 pt-20">
      {/* Header */}
      <section className="relative py-20 overflow-hidden bg-gray-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(34,197,94,0.1),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-green-400 text-xs font-bold uppercase tracking-widest mb-3">Get In Touch</p>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4">Contact Us</h1>
          <p className="text-gray-400 max-w-xl">
            Have a question, partnership enquiry, or just want to show some love? We&apos;re here for it.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-white font-bold text-lg mb-5">Club Information</h2>
              <div className="space-y-4">
                {[
                  {
                    icon: MapPin,
                    label: 'Address',
                    value: 'Ruben Stadium\nMukuru kwa Ruben\nEmbakasi South, Nairobi',
                  },
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: '+254 700 000 000',
                  },
                  {
                    icon: Mail,
                    label: 'Email',
                    value: 'creativehands6@gmail.com',
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-4 p-4 bg-white/5 border border-white/10 rounded-xl">
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-green-400" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{label}</p>
                      <p className="text-white text-sm font-medium whitespace-pre-line">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">
                Follow Us
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {socialLinks.map(({ icon: Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    className={`flex items-center gap-2 px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white text-sm font-medium transition-all ${color}`}
                  >
                    <Icon size={16} />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Photo */}
            <div className="relative h-44 rounded-2xl overflow-hidden">
              <Image src="/images/background.jpg" alt="Stadium" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-white font-bold text-sm">Ruben Stadium</p>
                <p className="text-gray-400 text-xs">Mukuru kwa Ruben — Our Home Ground</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full py-20 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                  <CheckCircle size={40} className="text-green-400" />
                </div>
                <h3 className="text-2xl font-black text-white mb-3">Message Sent!</h3>
                <p className="text-gray-400 max-w-md">
                  Thanks for reaching out. Our team will get back to you within 24 hours. Go Creative Hands!
                </p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
                  className="mt-8 px-6 py-3 bg-green-500 hover:bg-green-400 text-black font-bold rounded-full transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-white font-bold text-lg mb-6">Send a Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Mensah"
                      className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-green-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-green-500 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-green-500 transition-colors appearance-none"
                  >
                    <option value="" className="bg-zinc-900">Select a subject...</option>
                    <option value="general" className="bg-zinc-900">General Enquiry</option>
                    <option value="sponsorship" className="bg-zinc-900">Sponsorship / Partnership</option>
                    <option value="shop" className="bg-zinc-900">Shop / Orders</option>
                    <option value="media" className="bg-zinc-900">Media / Press</option>
                    <option value="youth" className="bg-zinc-900">Youth Academy</option>
                    <option value="other" className="bg-zinc-900">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell us what's on your mind..."
                    className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-green-500 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-green-500 hover:bg-green-400 disabled:bg-green-700 text-black font-bold text-base rounded-full transition-all hover:scale-105 active:scale-95"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
