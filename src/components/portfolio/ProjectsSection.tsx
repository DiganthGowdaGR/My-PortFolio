import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: "Explore World",
    description: "Explore World lets you book trips, find hidden gems, and branch out to new adventures. Smart travel planning, simplified.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    status: "ACTIVE",
    threat_level: "PRODUCTION",
    demoImage: "lovable-uploads/demos/exploreTheWorld.png",
    codeLink: "https://github.com/DiganthGowdaGR/Tourist-Project.git"
  },
  {
    id: 2,
    title: "CCTV_TRACKER",
    description: "An AI-powered CCTV anomaly detection system that identifies abnormal activities in real-time and alerts the nearest police station for rapid response.",
    tech: ["Python", "OpenCV", "TensorFlow", "Flask"],
    status: "DEVELOPMENT",
    threat_level: "ONGOING",
    demoImage: "/demos/cctv-tracker-demo.jpg",
    codeLink: "https://github.com/your-username/cctv-tracker"
  },
  {
    id: 3,
    title: "Work-Mithra",
    description: "Work-Mithra is a digital platform that connects skilled workers like electricians, plumbers, and tailors with clients who need reliable services.",
    tech: ["React", "NodeJS", "Json", "Tailwind CSS"],
    status: "ACTIVE",
    threat_level: "PRODUCTION",
    demoImage: "lovable-uploads/demos/Work-Mithra.png",
    codeLink: "https://github.com/your-username/work-mithra"
  },
  {
    id: 4,
    title: "Professional-Email-Assistant",
    description: "An AI-powered email responder web app with a futuristic space-themed interface that generates professional, human-like emails based on user input in real time.",
    tech: ["React", "NodeJS", "Json", "Tailwind CSS", "Framer Motion "],
    status: "ACTIVE",
    threat_level: "PRODUCTION",
    demoImage: "lovable-uploads/demos/gmailResponder.png",
    codeLink: "https://github.com/your-username/email-assistant"
  }
];

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  
  return (
    <section className="min-h-screen py-20 px-4 md:px-8 relative">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-12 grid-rows-12 h-full w-full">
          {Array.from({ length: 144 }).map((_, i) => (
            <div 
              key={i}
              className="border border-primary/10"
              style={{ animationDelay: `${i * 0.05}s` }}
            />
          ))}
        </div>
      </div>
      
      {/* Section Title */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="font-orbitron text-4xl md:text-6xl font-bold cyber-text-glow mb-4">
          &lt; ACTIVE_PROJECTS /&gt;
        </h2>
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent w-32 mx-auto"></div>
      </div>
      
      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-2 gap-8 relative z-10">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="group relative cursor-pointer"
            onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            {/* Project Card */}
            <div className={`
              bg-card p-6 cyber-border transition-all duration-500 h-full
              ${selectedProject === project.id ? 'cyber-glow transform scale-105' : 'hover:cyber-glow hover:transform hover:scale-105'}
              fade-in-up
            `}>
              {/* Project Header */}
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-orbitron text-xl font-bold text-primary group-hover:cyber-text-glow transition-all duration-300">
                  {project.title}
                </h3>
                <div className={`
                  px-2 py-1 text-xs font-tech border
                  ${project.status === 'ACTIVE' ? 'border-green-500 text-green-500' :
                    project.status === 'CLASSIFIED' ? 'border-red-500 text-red-500' :
                    project.status === 'DEVELOPMENT' ? 'border-yellow-500 text-yellow-500' :
                    'border-primary text-primary'}
                `}>
                  {project.status}
                </div>
              </div>
              
              {/* Project Status */}
              <div className="mb-4">
                <span className="font-tech text-sm text-muted-foreground">
                  PROJECT_STATUS: <span className="text-primary">{project.threat_level}</span>
                </span>
              </div>
              
              {/* Description */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.description}
              </p>
              
              {/* Tech Stack */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-sm font-tech border border-primary/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Hover Indicator */}
              <div className="flex justify-between items-center">
                <span className="font-tech text-xs text-muted-foreground">
                  [CLICK_TO_EXPAND]
                </span>
                <div className="w-4 h-4 border border-primary transform group-hover:rotate-45 transition-transform duration-300"></div>
              </div>
              
              {/* Expanded Content with Image and Code Link */}
              {selectedProject === project.id && (
                <div className="mt-6 pt-6 border-t border-primary/30 fade-in-up">
                  <div className="space-y-4">
                    <div>
                      <span className="font-tech text-sm text-primary">PROJECT_DEMO:</span>
                      <div className="mt-2 w-full overflow-hidden rounded-xl border border-primary/20">
                        <img 
                          src={project.demoImage}
                          alt={`${project.title} demo`}
                          className="w-full h-auto object-cover"
                        />
                      </div>
                    </div>

                    {/* ✅ Project Code Link */}
                    {project.codeLink && (
                      <a 
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center py-2 font-tech text-sm cyber-border bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                      >
                        VIEW_PROJECT_CODE
                      </a>
                    )}

                   
                    
                  </div>
                </div>
              )}
            </div>
            
            {/* Corner Decorations */}
            <div className="absolute -top-1 -left-1 w-4 h-4 border-l-2 border-t-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -top-1 -right-1 w-4 h-4 border-r-2 border-t-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-l-2 border-b-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-r-2 border-b-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </div>
    </section>
  );
};
