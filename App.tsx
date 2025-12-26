import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ChatWidget from './components/ChatWidget';
import { Mail, Linkedin, Github, Phone, MapPin } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        
        {/* Contact Section */}
        <section id="contact" className="py-24 bg-uzbek-blue text-white relative overflow-hidden">
          {/* Decorative background pattern */}
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Let's Build the Future</h2>
              <p className="text-blue-100 max-w-2xl mx-auto">
                Open to collaboration, consulting, and discussions on how technology can serve our community.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-8 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hover:bg-white/20 transition-all">
                <div className="inline-flex p-4 bg-white rounded-full text-uzbek-blue mb-4">
                  <Mail size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Email Me</h3>
                <p className="text-blue-100">contact@seyitbek.dev</p>
              </div>

              <div className="p-8 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hover:bg-white/20 transition-all">
                <div className="inline-flex p-4 bg-white rounded-full text-uzbek-blue mb-4">
                  <MapPin size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Location</h3>
                <p className="text-blue-100">Tashkent, Uzbekistan</p>
              </div>

              <div className="p-8 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hover:bg-white/20 transition-all">
                <div className="inline-flex p-4 bg-white rounded-full text-uzbek-blue mb-4">
                  <Phone size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Call</h3>
                <p className="text-blue-100">+998 90 123 45 67</p>
              </div>
            </div>

            <div className="flex justify-center space-x-8 mt-16">
              <a href="#" className="text-white hover:text-uzbek-gold transition-colors">
                <Linkedin size={32} />
              </a>
              <a href="#" className="text-white hover:text-uzbek-gold transition-colors">
                <Github size={32} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 border-t-4 border-uzbek-green">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Seyitbek Usmanov. Made with <span className="text-red-500">♥</span> and patriotic spirit.
          </p>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
};

export default App;