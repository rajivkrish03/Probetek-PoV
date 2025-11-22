import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="bg-slate-900 text-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
            <p className="text-slate-400 mb-8 text-lg">
              Have a complex testing requirement? Need a quote for equipment? 
              Our engineering team is ready to assist you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-white/10 p-3 rounded-lg mr-4">
                    <Mail className="h-6 w-6 text-probetek-orange" />
                </div>
                <div>
                    <p className="text-sm text-slate-400">Email Us</p>
                    <p className="font-medium text-lg">{COMPANY_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-white/10 p-3 rounded-lg mr-4">
                    <Phone className="h-6 w-6 text-probetek-teal" />
                </div>
                <div>
                    <p className="text-sm text-slate-400">Call Us</p>
                    <p className="font-medium text-lg">{COMPANY_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-white/10 p-3 rounded-lg mr-4">
                    <MapPin className="h-6 w-6 text-probetek-red" />
                </div>
                <div>
                    <p className="text-sm text-slate-400">Visit Us</p>
                    <p className="font-medium text-lg">{COMPANY_INFO.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-slate-800">
                <p className="text-sm text-slate-500 mb-4">Follow us on social media</p>
                <div className="flex space-x-4">
                    <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin /></a>
                    <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter /></a>
                    <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook /></a>
                </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 text-slate-900">
            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                        <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-probetek-teal focus:border-transparent outline-none" placeholder="John" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                        <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-probetek-teal focus:border-transparent outline-none" placeholder="Doe" />
                    </div>
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-probetek-teal focus:border-transparent outline-none" placeholder="john@company.com" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-probetek-teal focus:border-transparent outline-none">
                        <option>Product Inquiry</option>
                        <option>Service Request</option>
                        <option>Partnership</option>
                        <option>Other</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-probetek-teal focus:border-transparent outline-none" placeholder="Tell us about your requirements..."></textarea>
                </div>

                <button className="w-full py-3 bg-probetek-teal text-white font-bold rounded-lg hover:bg-emerald-600 transition-colors shadow-lg">
                    Send Message
                </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;