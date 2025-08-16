import { useState, useEffect } from 'react';
import { AboutSection } from '@/components/portfolio/AboutSection';
import { ProjectsSection } from '@/components/portfolio/ProjectsSection';
import { BlogSection } from '@/components/portfolio/BlogSection';
import { Navigation } from '@/components/portfolio/Navigation';

const Index = () => {
  const [activeSection, setActiveSection] = useState('about');
  
  // Handle smooth scrolling between sections
  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  // Update active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'projects', 'blog'];
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <Navigation activeSection={activeSection} onSectionChange={handleSectionChange} />
      
      {/* Sections */}
      <div id="about">
        <AboutSection />
      </div>
      
      <div id="projects">
        <ProjectsSection />
      </div>
      
      <div id="blog">
        <BlogSection />
      </div>
      
      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t border-primary/30">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center items-center space-x-2">
            <span className="font-tech text-primary text-lg">Sharath GR</span>
            <span className="text-2xl">😊</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
