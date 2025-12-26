import React from 'react';
import { ExternalLink, Github, Star } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: "Osmondagi Bolalar",
    category: "Media & Education",
    description: "A transformative project interviewing successful Uzbeks worldwide, inspiring the youth to dream big and achieve global success.",
    imageUrl: "https://picsum.photos/600/400?random=10",
    techStack: ["Media", "Community", "Education"]
  },
  {
    id: 2,
    title: "Najot Ta'lim Platform",
    category: "LMS / EdTech",
    description: "A custom-built Learning Management System serving thousands of students with automated homework checking, video streaming, and progress tracking.",
    imageUrl: "https://picsum.photos/600/400?random=11",
    techStack: ["React", "Go", "PostgreSQL", "AWS"]
  },
  {
    id: 3,
    title: "Abutech Digital Solutions",
    category: "Enterprise Software",
    description: "Delivering high-load software solutions for the banking and logistics sectors of Uzbekistan, enhancing digital sovereignty.",
    imageUrl: "https://picsum.photos/600/400?random=12",
    techStack: ["Microservices", "Kubernetes", "Next.js"]
  }
];

const Projects: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            National <span className="text-uzbek-red">Impact</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-uzbek-blue via-white to-uzbek-green mx-auto rounded-full border border-gray-200"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Projects designed not just for profit, but for the prosperity of our people.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div key={project.id} className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative overflow-hidden h-56">
                <div className="absolute inset-0 bg-uzbek-blue/20 z-10 group-hover:bg-transparent transition-colors"></div>
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-uzbek-blue shadow-sm">
                  {project.category}
                </div>
              </div>
              
              <div className="p-8 relative">
                 {/* Decorative star */}
                <div className="absolute -top-6 right-8 w-12 h-12 bg-uzbek-gold rounded-full flex items-center justify-center shadow-lg transform group-hover:rotate-180 transition-transform duration-500">
                   <Star className="text-white fill-current w-6 h-6" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3 font-serif">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed border-b border-gray-100 pb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-gray-50 text-uzbek-blue border border-blue-100 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="h-2 w-full bg-gradient-to-r from-uzbek-blue via-uzbek-white to-uzbek-green"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;