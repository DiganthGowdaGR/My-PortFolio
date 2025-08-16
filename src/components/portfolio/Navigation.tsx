import { useState } from 'react';

interface NavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export const Navigation = ({ activeSection, onSectionChange }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const sections = [
    { id: 'about', label: 'ABOUT', icon: '◈' },
    { id: 'projects', label: 'PROJECTS', icon: '◇' },
    { id: 'blog', label: 'INTEL', icon: '◉' }
  ];
  
  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-8 right-8 z-50 hidden md:block">
        <div className="bg-card/90 backdrop-blur-sm cyber-border p-4">
          <div className="space-y-4">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => onSectionChange(section.id)}
                className={`
                  flex items-center gap-3 w-full px-4 py-2 font-tech text-sm transition-all duration-300
                  ${activeSection === section.id 
                    ? 'text-primary cyber-text-glow bg-primary/10' 
                    : 'text-muted-foreground hover:text-primary'
                  }
                `}
              >
                <span className="text-primary">{section.icon}</span>
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
      
      {/* Mobile Navigation */}
      <nav className="fixed top-4 right-4 z-50 md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-card cyber-border p-3 text-primary hover:cyber-glow transition-all duration-300"
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            <div className={`w-4 h-0.5 bg-primary transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-1' : ''}`}></div>
            <div className={`w-4 h-0.5 bg-primary transition-all duration-300 mt-1 ${isOpen ? '-rotate-45 -translate-y-1' : ''}`}></div>
          </div>
        </button>
        
        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-16 right-0 bg-card/95 backdrop-blur-sm cyber-border p-4 min-w-48">
            <div className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => {
                    onSectionChange(section.id);
                    setIsOpen(false);
                  }}
                  className={`
                    flex items-center gap-3 w-full px-4 py-2 font-tech text-sm transition-all duration-300
                    ${activeSection === section.id 
                      ? 'text-primary cyber-text-glow bg-primary/10' 
                      : 'text-muted-foreground hover:text-primary'
                    }
                  `}
                >
                  <span className="text-primary">{section.icon}</span>
                  {section.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};