'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Globe, Share2, Rss, Radio, Mail, MapPin, Phone } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/fixtures', label: 'Fixtures' },
  { href: '/table', label: 'League Table' },
  { href: '/squad', label: 'Squad' },
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

const socialLinks = [
  { icon: Globe, href: '#', label: 'Facebook' },
  { icon: Share2, href: '#', label: 'Twitter' },
  { icon: Radio, href: '#', label: 'Instagram' },
  { icon: Rss, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-gray-900 border-t border-white/10">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-green-500">
                <Image src="/images/logo.jpg" alt="Creative Hands FC" fill sizes="48px" className="object-cover" />
              </div>
              <div>
                <p className="text-white font-black text-base leading-tight">CREATIVE HANDS</p>
                <p className="text-green-400 text-xs font-semibold tracking-widest">FOOTBALL CLUB</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Built from Passion, Driven by Unity. Creative Hands FC — where every touch tells a story.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-green-500 text-gray-400 hover:text-black transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-green-400 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-5">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={16} className="text-green-400 mt-0.5 shrink-0" />
                <span>Ruben Stadium, Mukuru kwa Ruben , Embakasi South</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={16} className="text-green-400 shrink-0" />
                <a href="tel:+254700000000" className="hover:text-green-400 transition-colors">
                  +254 700 000 000
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={16} className="text-green-400 shrink-0" />
                <a href="mailto:creativehands6@gmail.com" className="hover:text-green-400 transition-colors">
                  creativehands6@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-5">
              Newsletter
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Stay updated with match results, fixtures, and club news.
            </p>
            {subscribed ? (
              <div className="px-4 py-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm font-medium">
                Thanks for subscribing! ⚽
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-3 bg-green-500 hover:bg-green-400 text-black font-bold text-sm rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 bg-gray-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Creative Hands FC. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Creative Hands — Built from Passion, Driven by Unity
          </p>
        </div>
      </div>
    </footer>
  );
}
