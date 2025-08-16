export const BlogsPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "How I Built a MERN Stack Project",
      image: "/lovable-uploads/blog/blog1.jpg",
      content: `This blog explains how I built 'Explore World' using the MERN stack. I cover MongoDB schema design, Express APIs, React components, and deployment.`,
    },
    {
      id: 2,
      title: "AI-Powered CCTV Tracker",
      image: "/lovable-uploads/blog/blog2.jpg",
      content: `How I built a real-time anomaly detection system using Python, TensorFlow, and OpenCV. Architecture, logic, and deployment included.`,
    },
    {
      id: 3,
      title: "Professional AI Email Assistant",
      image: "/lovable-uploads/blog/blog3.jpg",
      content: `Behind the scenes of my AI email responder with futuristic UI using React, Node, Framer Motion. Covers prompt design + theme.`,
    }
  ];

  return (
    <section className="min-h-screen py-20 px-4 md:px-8 bg-background text-foreground">
      <div className="text-center mb-16">
        <h2 className="font-orbitron text-4xl md:text-6xl font-bold cyber-text-glow mb-4">
          &lt; MY_BLOGS /&gt;
        </h2>
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent w-32 mx-auto"></div>
      </div>

      <div className="max-w-5xl mx-auto space-y-12">
        {blogPosts.map((post) => (
          <div key={post.id} className="cyber-border p-6 bg-card rounded-lg">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-64 object-cover rounded mb-4 border border-primary/20"
            />
            <h3 className="font-orbitron text-2xl text-primary mb-2">{post.title}</h3>
            <p className="text-muted-foreground font-tech text-sm whitespace-pre-line">
              {post.content}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
