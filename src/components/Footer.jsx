import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { StackedLogo } from './Logo';
import { COMPANY, legalNameNoDot } from '../config/company';

const FooterLink = ({ to, children }) => (
  <li><Link to={to} className="hover:text-brand-accent">{children}</Link></li>
);

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <StackedLogo light className="h-28 w-auto -ml-3 mb-2" />
          <p className="text-sm leading-relaxed max-w-xs">
            <span className="font-semibold block mb-1">Code. Innovate. Evolve.</span>
            Business software and IT solutions tailored to your needs.
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <FooterLink to="/field-force">EterniRo Field Force</FooterLink>
            <FooterLink to="/about">About Us</FooterLink>
            <FooterLink to="/career">Careers</FooterLink>
            <FooterLink to="/contact">Contact</FooterLink>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-white font-semibold mb-4">Legal</h3>
          <ul className="space-y-2 text-sm">
            <FooterLink to="/privacy">Privacy Policy</FooterLink>
            <FooterLink to="/delete-account">Delete your account</FooterLink>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Get In Touch</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0" />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-brand-accent">{COMPANY.email}</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0" />
              <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="hover:text-brand-accent">{COMPANY.phone}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="shrink-0 mt-0.5" />
              <span>
                {COMPANY.legalName}
                {COMPANY.registeredAddress.map((line) => <span key={line} className="block">{line}</span>)}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-12 pt-8 text-center text-xs text-gray-400 px-4">
        © {new Date().getFullYear()} {legalNameNoDot()}. All rights reserved.
        {COMPANY.cin ? <span className="block mt-1">CIN: {COMPANY.cin}</span> : null}
      </div>
    </footer>
  );
};

export default Footer;
