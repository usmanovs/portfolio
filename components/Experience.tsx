import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { ExperienceItem } from '../types';

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Founder & CEO",
    company: "Najot Ta'lim",
    period: "2018 - Present",
    description: "Established one of Uzbekistan's leading IT academies. Developed a comprehensive ecosystem for learning modern programming languages, helping thousands of youth find high-paying jobs in the tech sector."
  },
  {
    id: 2,
    role: "Co-Founder",
    company: "Udevs",
    period: "2020 - Present",
    description: "Building an outsourcing company that exports high-quality Uzbek code to the world. Managing large-scale projects for international clients while creating local jobs."
  },
  {
    id: 3,
    role: "Senior Software Engineer",
    company: "Super Dispatch (USA/Uzbekistan)",
    period: "2016 - 2018",
    description: "Worked on complex logistics software. Gained deep insights into western work ethics and engineering standards, which I now implement in local projects."
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-gray-50 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Service to the <span className="text-uzbek-green">Nation</span>
          </h2>
          <div className="w-24 h-1 bg-uzbek-red mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600">My professional path dedicated to elevating our country's tech potential.</p>
        </div>

        <div className="relative">
          {/* Vertical Line with Gradient */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-uzbek-blue via-white to-uzbek-green rounded-full"></div>

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div key={exp.id} className={`relative flex items-center w-full ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                
                {/* Center Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 bg-white border-4 border-uzbek-gold rounded-full z-10 shadow-lg">
                  <div className="w-4 h-4 bg-uzbek-blue rounded-full"></div>
                </div>
                
                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'pr-12 md:text-right' : 'pl-12 md:text-left'}`}>
                  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group">
                    <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-uzbek-blue text-xs font-bold uppercase tracking-wide mb-3">
                         <Calendar className="w-3 h-3 mr-2" /> {exp.period}
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-uzbek-blue transition-colors">{exp.role}</h3>
                      <h4 className="text-lg text-uzbek-green font-semibold mb-4 flex items-center">
                        {exp.company}
                        {index % 2 !== 0 && <MapPin className="w-4 h-4 ml-2" />}
                      </h4>
                      <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;