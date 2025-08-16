import { useEffect, useState } from 'react';

export const IntroSection = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'SHARATH';
  
  useEffect(() => {
    let currentIndex = 0;
    const timer = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(timer);
      }
    }, 150);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
          {Array.from({ length: 64 }).map((_, i) => (
            <div 
              key={i}
              className="border border-primary/20 animate-pulse"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full float opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
      
      {/* Main Content */}
      <div className="text-center z-10 relative">
        {/* Glowing Lines Above */}
        <div className="flex justify-center mb-8">
          <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent w-64 cyber-glow"></div>
        </div>
        
        {/* Main Title with Typewriter Effect */}
        <h1 className="font-orbitron text-6xl md:text-8xl font-black mb-4 relative">
          <span className="cyber-text-glow glitch">
            {displayedText}
            <span className="animate-pulse">|</span>
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="font-tech text-xl md:text-2xl text-muted-foreground mb-8 fade-in-up">
          &lt; WEB_DEVELOPER / &gt;
        </p>
        
        {/* Interactive Button */}
        <button className="font-audiowide px-8 py-4 bg-card cyber-border text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 glow-pulse">
          EXPLORE_PROJECTS
        </button>
        
        {/* Glowing Lines Below */}
        <div className="flex justify-center mt-8">
          <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent w-64 cyber-glow"></div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};