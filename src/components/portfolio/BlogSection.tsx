import { useNavigate } from "react-router-dom";

export const BlogSection = () => {
  const navigate = useNavigate();

  const handleBlogClick = () => {
    navigate("/blogs"); // Navigate in same tab to /blogs route
  };

  const blogImages = [
    "/lovable-uploads/blog/blog1.jpg",
    "/lovable-uploads/blog/blog2.jpg",
    "/lovable-uploads/blog/blog3.jpg"
  ];

  return (
    <section className="min-h-screen py-20 px-4 md:px-8 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff6b35' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="font-orbitron text-4xl md:text-6xl font-bold cyber-text-glow mb-4">
          &lt; TECH_BLOGS /&gt;
        </h2>
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent w-32 mx-auto"></div>
      </div>

      {/* Blog Content */}
      <div className="max-w-4xl mx-auto text-center">
        <div
          className="bg-card p-12 cyber-border relative overflow-hidden cursor-pointer hover:cyber-glow transition-all duration-300"
          onClick={handleBlogClick}
        >
          {/* Background Effect */}
          <div className="absolute inset-0">
            <div className="grid grid-cols-12 grid-rows-8 h-full w-full opacity-20">
              {Array.from({ length: 96 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-primary/10"
                  style={{ animationDelay: `${i * 0.02}s` }}
                />
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="mb-8">
              <h3 className="font-orbitron text-2xl md:text-3xl font-bold text-primary mb-4">
                CLICK HERE FOR BLOGS
              </h3>
              <p className="text-muted-foreground font-tech text-lg">
                Explore my latest insights on web development, technology trends, and coding best practices.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="font-tech text-sm text-primary">
                  [STATUS] BLOG_SYSTEM: READY
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {blogImages.map((src, i) => (
                  <div key={i} className="bg-secondary p-4 cyber-border">
                    <img
                      src={src}
                      alt={`Blog Post ${i + 1}`}
                      className="h-32 w-full object-cover rounded mb-4"
                    />
                    <h4 className="font-tech text-primary text-sm mb-2">BLOG_POST_{i + 1}</h4>
                    <p className="text-muted-foreground text-xs">Click Here..!</p>
                  </div>
                ))}
              </div>

              <p className="text-muted-foreground text-sm font-tech mt-6">
                Click anywhere to access the full blog section with detailed articles and tutorials.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
