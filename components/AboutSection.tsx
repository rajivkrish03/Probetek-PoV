
import React from 'react';
import { CheckCircle } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
          
          <div className="relative mb-16 lg:mb-0 order-2 lg:order-1">
             <div className="absolute -top-10 -left-10 w-40 h-40 bg-probetek-orange/10 rounded-full blur-3xl"></div>
             <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-probetek-teal/10 rounded-full blur-3xl"></div>
             
             <div className="relative">
                <img 
                    src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80" 
                    alt="Engineering Laboratory" 
                    className="relative z-10 w-full shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
                {/* Decorative frame */}
                <div className="absolute inset-0 border-2 border-slate-900 translate-x-4 translate-y-4 -z-0"></div>
             </div>

             <div className="absolute -bottom-10 -right-10 bg-white p-8 shadow-2xl z-20 max-w-xs hidden md:block border-t-4 border-probetek-teal">
                <p className="text-5xl font-black text-slate-900 mb-1">10+</p>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Years of Engineering Excellence</p>
             </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-12 bg-slate-300"></span>
                <h2 className="text-slate-400 font-bold tracking-widest uppercase text-xs">About Probetek</h2>
            </div>
            
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
              Empowering Innovation, <br />
              <span className="text-probetek-teal">Driving Results</span>
            </h3>
            
            <p className="text-slate-600 text-lg mb-8 leading-relaxed font-light">
              {COMPANY_INFO.aboutShort} With over a decade of proven expertise, our technically qualified team provides solutions that go far beyond standard product supply — we deliver value, precision, and reliability.
            </p>

            <div className="bg-white p-8 shadow-sm mb-10 border-l-4 border-probetek-orange">
                <h4 className="text-lg font-bold text-slate-900 mb-3 uppercase tracking-wide">Our Mission</h4>
                <p className="text-slate-600 italic font-serif text-lg">
                    "{COMPANY_INFO.mission}"
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                    "Specialized Industrial Solutions",
                    "Academic Research Support",
                    "Technically Qualified Team",
                    "Global Standards Compliance"
                ].map((item, index) => (
                    <div key={index} className="flex items-center text-slate-800 font-medium">
                        <CheckCircle className="h-5 w-5 text-probetek-teal mr-3 flex-shrink-0" />
                        {item}
                    </div>
                ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
