import React from 'react';
import { PRODUCTS } from '../constants';
import { ArrowUpRight, Zap } from 'lucide-react';

const ProductSection: React.FC = () => {
  return (
    <section id="products" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <div className="flex items-center gap-2 mb-4">
                <span className="h-px w-8 bg-probetek-teal"></span>
                <span className="text-probetek-teal font-bold tracking-widest uppercase text-xs">Our Solutions</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">
              Cutting-Edge <br /> Equipment
            </h2>
          </div>
          <p className="max-w-md text-slate-500 text-lg mt-6 md:mt-0 leading-relaxed">
            Discover our range of high-performance testing systems designed for extreme accuracy and reliability in demanding environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, idx) => (
            <div 
              key={product.id} 
              className="group relative bg-slate-50 border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
            >
              {/* Gradient Border on Hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-probetek-orange via-probetek-red to-probetek-teal transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20"></div>

              {/* Image Container */}
              <div className="relative h-72 overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 z-20">
                    <span className="bg-slate-900/90 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 uppercase tracking-widest shadow-lg border-b-2 border-probetek-teal">
                        {product.category}
                    </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-8 relative">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-probetek-teal transition-colors leading-tight pr-4">
                    {product.title}
                  </h3>
                  <div className="bg-slate-200 p-2 rounded-full group-hover:bg-probetek-teal group-hover:text-white transition-colors">
                     <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                  </div>
                </div>
                
                <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3">
                  {product.description}
                </p>

                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-slate-900 transition-colors">
                  <Zap size={14} className="text-probetek-orange fill-current" />
                  <span>View Specs</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <a 
            href="#contact" 
            className="inline-flex items-center gap-3 border-b-2 border-slate-900 text-slate-900 pb-1 text-sm font-black uppercase tracking-widest hover:text-probetek-teal hover:border-probetek-teal transition-all"
          >
            View Full Catalog <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;