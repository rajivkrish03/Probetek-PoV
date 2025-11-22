
import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

const NEWS_ITEMS = [
  {
    id: 1,
    date: "Oct 12, 2024",
    title: "Probetek at Middle East Energy 2024",
    excerpt: "Join us at booth S2-110 to explore our latest Smart Grid testing solutions and meet our technical directors.",
    category: "Events",
    image: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: 2,
    date: "Sep 01, 2024",
    title: "New Battery Test Systems Launched",
    excerpt: "Introducing our new high-voltage testing series for EV battery packs, designed for the next generation of electric vehicles.",
    category: "Product Launch",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: 3,
    date: "Aug 15, 2024",
    title: "Partnership with Dubai Future Labs",
    excerpt: "We are proud to announce our strategic partnership to foster innovation in robotics and automation testing.",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1560179707-f14e90ef3dab?auto=format&fit=crop&w=1000&q=80"
  }
];

const NewsEvents: React.FC = () => {
  return (
    <section id="news" className="py-32 bg-slate-950 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-probetek-teal/5 blur-[120px] rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-slate-800 pb-8">
          <div>
            <h2 className="text-4xl font-black tracking-tight text-white mb-3">Latest Insights</h2>
            <p className="text-slate-400 text-lg font-light">Updates from the forefront of engineering.</p>
          </div>
          <a href="#" className="hidden md:flex items-center text-white hover:text-probetek-teal transition-colors font-bold mt-4 md:mt-0 tracking-wide text-sm uppercase group">
            View Archive <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {NEWS_ITEMS.map((item) => (
            <div key={item.id} className="group cursor-pointer flex flex-col">
              <div className="relative overflow-hidden mb-6 h-64 bg-slate-900">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" 
                />
                <div className="absolute top-0 left-0 p-4">
                    <span className="bg-probetek-orange text-slate-900 text-[10px] font-black px-3 py-1 uppercase tracking-wider">
                        {item.category}
                    </span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-xs text-slate-500 font-bold uppercase tracking-wider mb-3">
                <Calendar size={12} className="text-probetek-teal" />
                {item.date}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-probetek-teal transition-colors leading-tight">
                {item.title}
              </h3>
              
              <p className="text-slate-400 leading-relaxed text-sm mb-6 flex-grow">
                {item.excerpt}
              </p>
              
              <div className="flex items-center text-xs font-bold text-white uppercase tracking-widest group-hover:text-probetek-teal transition-colors">
                Read Full Story <div className="w-8 h-px bg-current ml-3"></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 md:hidden text-center">
           <a href="#" className="inline-flex items-center text-white font-bold uppercase text-sm tracking-wider">
            View Archive <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default NewsEvents;
