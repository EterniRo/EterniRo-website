import React from 'react';
import { Link } from 'react-router-dom'; // <--- IMPORT THIS
import Logo from './Logo';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="bg-white inline-block px-2 py-1 rounded mb-4">
             <Logo />
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
    <span className="font-semibold block mb-1">Code. Innovate. Evolve.</span>
    We provide comprehensive IT solutions tailored to your business needs.
  </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            {/* UPDATED LINKS BELOW: Changed <a> to <Link> and removed .html */}
            <li><Link to="/about" className="hover:text-brand-primary">About Us</Link></li>
            <li><Link to="/career" className="hover:text-brand-primary">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-brand-primary">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Get In Touch</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><Mail size={16} /> contact@eterniro.com</li>
            <li className="flex items-center gap-2"><MapPin size={16} /> Pune, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-12 pt-8 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} EterniRo Solutions. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;