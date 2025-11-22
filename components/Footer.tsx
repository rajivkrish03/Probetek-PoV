import React from 'react';
import Logo from './Logo';
import { COMPANY_INFO } from '../constants';
import { Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-slate-400 pt-24 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand */}
          <div className="space-y-6">
            <Logo className="h-8 text-white" textColor="text-white" />
            <p className="text-sm leading-relaxed text-slate-400">
              Empowering the future of engineering with precision research equipment and testing solutions.
            </p>
            <div className="flex gap-4">
               <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-probetek-teal hover:text-white transition-all hover:-translate-y-1">
                 <Linkedin size={18} />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-probetek-teal hover:text-white transition-all hover:-translate-y-1">
                 <Twitter size={18} />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-probetek-teal hover:text-white transition-all hover:-translate-y-1">
                 <Facebook size={18} />
               </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-6">Navigation</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white hover:pl-2 transition-all duration-300">Home</a></li>
              <li><a href="#products" className="hover:text-white hover:pl-2 transition-all duration-300">Products</a></li>
              <li><a href="#about" className="hover:text-white hover:pl-2 transition-all duration-300">About Us</a></li>
              <li><a href="#news" className="hover:text-white hover:pl-2 transition-all duration-300">News & Insights</a></li>
              <li><a href="#contact" className="hover:text-white hover:pl-2 transition-all duration-300">Get in Touch</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-6">Solutions</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white hover:pl-2 transition-all duration-300">Aviation Safety</a></li>
              <li><a href="#" className="hover:text-white hover:pl-2 transition-all duration-300">Climatic Testing</a></li>
              <li><a href="#" className="hover:text-white hover:pl-2 transition-all duration-300">Smart Grid Analysis</a></li>
              <li><a href="#" className="hover:text-white hover:pl-2 transition-all duration-300">Battery & EV</a></li>
              <li><a href="#" className="hover:text-white hover:pl-2 transition-all duration-300">Power Quality</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-6">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <span className="w-20 text-xs font-bold text-slate-600 uppercase mt-0.5">Email</span>
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-slate-300 hover:text-probetek-teal transition-colors">{COMPANY_INFO.email}</a>
              </li>
              <li className="flex items-start">
                <span className="w-20 text-xs font-bold text-slate-600 uppercase mt-0.5">Phone</span>
                <span className="text-slate-300">{COMPANY_INFO.phone}</span>
              </li>
              <li className="flex items-start">
                <span className="w-20 text-xs font-bold text-slate-600 uppercase mt-0.5">Office</span>
                <span className="text-slate-300">{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Probetek Engineering. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;