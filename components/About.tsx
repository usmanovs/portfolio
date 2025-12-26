import React from 'react';
import { Code, Globe, Award, Users, BookOpen, Rocket } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Background Ornament */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-uzbek-blue/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-uzbek-green/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Mission & <span className="text-uzbek-blue">Vision</span>
          </h2>
          <div className="flex justify-center items-center gap-2">
            <div className="w-16 h-1 bg-uzbek-blue rounded-full"></div>
            <div className="w-4 h-4 bg-uzbek-gold rotate-45"></div>
            <div className="w-16 h-1 bg-uzbek-green rounded-full"></div>
          </div>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto italic">
            "To raise a generation of world-class engineers who will carry the flag of Uzbekistan into the digital era."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-uzbek-blue to-uzbek-green transform translate-x-6 translate-y-6 rounded-2xl"></div>
            <div className="relative bg-white p-2 rounded-2xl shadow-2xl">
               <img 
                 src="https://picsum.photos/id/3/800/800" 
                 alt="Seyitbek Usmanov Teaching" 
                 className="w-full h-auto rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
               />
               <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-4 rounded-lg border-l-4 border-uzbek-red shadow-lg">
                  <p className="font-serif font-bold text-gray-800">Seyitbek Usmanov</p>
                  <p className="text-sm text-uzbek-blue">Founder, Educator, Patriot</p>
               </div>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-gray-900 leading-tight">
              Architecting the <span className="text-uzbek-green underline decoration-uzbek-gold decoration-4 underline-offset-4">Intellectual Capital</span> of Our Nation
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              As a dedicated son of the Silk Road, I believe our greatest resource is not gold or cotton, but the minds of our youth. With extensive experience in Software Engineering and Education Management, I have dedicated my career to building platforms that bridge the gap between Uzbek talent and global opportunities.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              From founding leading IT academies to consulting on national digital infrastructure, every line of code I write and every student I mentor is a step towards a prosperous, digital Uzbekistan.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              <div className="flex items-start p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                <div className="p-3 bg-uzbek-blue text-white rounded-lg mr-4">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Community</h4>
                  <p className="text-sm text-gray-600">Mentored 5,000+ Students</p>
                </div>
              </div>
              
              <div className="flex items-start p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors">
                <div className="p-3 bg-uzbek-green text-white rounded-lg mr-4">
                  <Rocket className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Innovation</h4>
                  <p className="text-sm text-gray-600">Launching Startups</p>
                </div>
              </div>

              <div className="flex items-start p-4 bg-red-50 rounded-xl hover:bg-red-100 transition-colors">
                <div className="p-3 bg-uzbek-red text-white rounded-lg mr-4">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Education</h4>
                  <p className="text-sm text-gray-600">Modern Curriculum</p>
                </div>
              </div>

              <div className="flex items-start p-4 bg-yellow-50 rounded-xl hover:bg-yellow-100 transition-colors">
                <div className="p-3 bg-uzbek-gold text-white rounded-lg mr-4">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Global Reach</h4>
                  <p className="text-sm text-gray-600">International Standards</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;