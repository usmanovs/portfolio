import React from 'react';
import { ArrowRight, Star, Moon } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Flag Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0099B5] via-[#FFFFFF] to-[#1EB53A] opacity-90"></div>
      
      {/* Thin Red Lines (Symbolic of the flag) */}
      <div className="absolute top-1/3 left-0 w-full h-1 bg-uzbek-red opacity-60"></div>
      <div className="absolute bottom-1/3 left-0 w-full h-1 bg-uzbek-red opacity-60"></div>
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16">
        
        {/* Emblematic Icon */}
        <div className="inline-flex items-center justify-center mb-8 relative">
           <div className="absolute inset-0 bg-white/30 blur-xl rounded-full"></div>
           <Moon className="w-16 h-16 text-white fill-current relative z-10 mr-4 drop-shadow-lg" />
           <div className="flex space-x-1 relative z-10 mt-2">
             {[...Array(12)].map((_, i) => (
               <Star key={i} className="w-3 h-3 text-white fill-current animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
             ))}
           </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-md">
          Seyitbek <span className="text-uzbek-gold text-shadow-lg">Usmanov</span>
        </h1>
        
        <p className="mt-4 text-xl md:text-2xl text-gray-900 font-medium max-w-3xl mx-auto leading-relaxed bg-white/40 backdrop-blur-sm p-6 rounded-xl border border-white/50 shadow-lg">
          <span className="block mb-2 font-serif text-uzbek-blue font-bold tracking-widest uppercase text-sm">Visionary Tech Leader</span>
          Empowering the <span className="text-uzbek-blue font-bold">New Uzbekistan</span> through education, innovation, and digital transformation. 
          Building a future where our code serves our people.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6">
          <a href="#portfolio" className="group relative px-8 py-4 bg-uzbek-blue text-white font-bold rounded-lg overflow-hidden shadow-xl transition-all hover:scale-105 hover:bg-blue-700 border-2 border-transparent hover:border-uzbek-gold">
            <span className="flex items-center">
              Explore Projects <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          <a href="#contact" className="px-8 py-4 bg-white/90 text-uzbek-green font-bold rounded-lg shadow-xl transition-all hover:bg-white hover:text-uzbek-blue hover:scale-105">
            Connect for Collaboration
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;