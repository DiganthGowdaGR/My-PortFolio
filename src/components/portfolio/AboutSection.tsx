export const AboutSection = () => {
  return (
    <section className="min-h-screen py-20 px-4 md:px-8 relative">
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="font-orbitron text-4xl md:text-6xl font-bold cyber-text-glow mb-4">
          &lt; ABOUT_ME /&gt;
        </h2>
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent w-32 mx-auto"></div>
      </div>
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Avatar/Profile Image */}
        <div className="flex justify-center">
          <div className="relative">
            {/* Profile Image */}
            <div className="w-64 h-64 rounded-lg cyber-border overflow-hidden relative">
              <img 
                src="/lovable-uploads/sharath7.jpg" 
                alt="Sharath Profile" 
                className="w-full h-full object-cover"
              />
              
              {/* Scanning Lines Effect */}
              <div className="absolute inset-0">
                <div className="h-1 w-full bg-primary/50 absolute animate-bounce" style={{ top: '20%' }}></div>
                <div className="h-1 w-full bg-primary/30 absolute animate-bounce" style={{ top: '60%', animationDelay: '1s' }}></div>
              </div>
            </div>
            
            {/* Name below the image */}
            <div className="text-center mt-4">
              <h3 className="font-tech text-primary text-xl">Sharath GR</h3>
            </div>
            
            {/* Social Links */}
            <div className="flex justify-center gap-6 mt-4">
              <a 
                href="https://github.com/DiganthGowdaGR" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:cyber-text-glow transition-all duration-300 font-tech"
              >
                GITHUB://
              </a>
              <a 
                href="https://www.linkedin.com/in/sharath-gowda-g-r-372832281" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:cyber-text-glow transition-all duration-300 font-tech"
              >
                LINKEDIN://
              </a>
            </div>
            
            {/* Corner Brackets */}
            <div className="absolute -top-2 -left-2 w-8 h-8 border-l-2 border-t-2 border-primary"></div>
            <div className="absolute -top-2 -right-2 w-8 h-8 border-r-2 border-t-2 border-primary"></div>
            <div className="absolute -bottom-2 -left-2 w-8 h-8 border-l-2 border-b-2 border-primary"></div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-r-2 border-b-2 border-primary"></div>
          </div>
        </div>
        
        {/* About Text */}
        <div className="space-y-6">
          <div className="float">
            <h3 className="font-tech text-2xl text-primary mb-4">
              [SYSTEM_STATUS: ONLINE]
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Welcome to my digital workspace. I am a passionate web developer with expertise in 
              full-stack development, modern frameworks, and creating innovative digital solutions. 
              My mission is to build seamless, user-centric applications that solve real-world problems.
            </p>
          </div>
          
          <div className="float" style={{ animationDelay: '1s' }}>
            <h4 className="font-tech text-xl text-primary mb-3">CORE_TECHNOLOGIES:</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center">
                <span className="text-primary mr-2">&gt;</span>
                Frontend Development (React, Next.js, TypeScript)
              </li>
              <li className="flex items-center">
                <span className="text-primary mr-2">&gt;</span>
                Backend Development (Node.js, Python, APIs)
              </li>
              <li className="flex items-center">
                <span className="text-primary mr-2">&gt;</span>
                Database Design & Management (MongoDB, PostgreSQL)
              </li>
              <li className="flex items-center">
                <span className="text-primary mr-2">&gt;</span>
                Cloud Deployment & DevOps (AWS, Docker, CI/CD)
              </li>
            </ul>
          </div>
          
          <div className="float" style={{ animationDelay: '2s' }}>
            <div className="bg-card p-6 cyber-border">
              <p className="font-tech text-primary">
                "Code is poetry written in logic. Every line should be crafted with purpose and elegance."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};