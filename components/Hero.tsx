import React from 'react';
import { ChevronRight, PlayCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-900 flex items-center">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-50 scale-105 animate-fade-in"
          poster="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2070&q=80"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-factory-machines-in-motion-4774-large.mp4" type="video/mp4" />
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2070&q=80" 
            alt="Industrial Background" 
            className="w-full h-full object-cover"
          />
        </video>
        {/* Cinematic Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/60 to-slate-900/10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8 opacity-0 animate-slide-up">
            <div className="h-0.5 w-16 bg-probetek-teal shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
            <span className="text-probetek-teal font-bold tracking-[0.3em] uppercase text-sm text-shadow-sm">
              Engineering The Future
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[0.9] mb-10 opacity-0 animate-slide-up-delay drop-shadow-2xl">
            ADVANCED <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-300 to-slate-500">
              RESEARCH
            </span> <br/>
            SYSTEMS
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-2xl leading-relaxed font-light opacity-0 animate-slide-up-delay-2 border-l-4 border-probetek-orange pl-6">
            Probetek Engineering delivers precision testing equipment and industrial solutions that empower innovation. We bridge the gap between theoretical research and practical application.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 opacity-0 animate-slide-up-delay-2">
            <a 
              href="#products" 
              className="group relative overflow-hidden px-8 py-4 bg-white text-slate-900 font-bold rounded-none transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] flex items-center justify-center"
            >
              <div className="absolute inset-0 w-full h-full bg-slate-200 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative z-10 flex items-center tracking-wider uppercase text-sm">
                Explore Products <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            
            <a 
              href="#about" 
              className="group px-8 py-4 bg-transparent border border-white/30 text-white font-bold rounded-none hover:bg-white/10 hover:border-white transition-all flex items-center justify-center backdrop-blur-sm"
            >
              <span className="flex items-center tracking-wider uppercase text-sm">
                <PlayCircle className="mr-3 h-5 w-5 text-probetek-teal group-hover:scale-110 transition-transform" />
                Watch Showreel
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block opacity-0 animate-fade-in" style={{animationDelay: '2s'}}>
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest text-slate-400">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-probetek-teal to-transparent"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;