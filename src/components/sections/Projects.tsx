import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const projects = [
  {
    id: 1,
    category: "CGI & Motion",
    title: "NEON DREAMS",
    description: "A cinematic exploration of cyberpunk aesthetics using Unreal Engine 5 and Cinema 4D.",
    tools: ["Unreal Engine", "Cinema 4D", "After Effects"],
    year: "2023",
    color: "#B600A8",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1500&auto=format&fit=crop"
  },
  {
    id: 2,
    category: "Brand Identity",
    title: "AURA SYSTEMS",
    description: "Complete visual identity and motion guidelines for a futuristic AI startup.",
    tools: ["Figma", "Illustrator", "Blender"],
    year: "2024",
    color: "#7621B0",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1500&auto=format&fit=crop"
  },
  {
    id: 3,
    category: "Web Experience",
    title: "VOID COMMERCE",
    description: "An immersive, WebGL-powered e-commerce platform for high-end digital fashion.",
    tools: ["React", "Three.js", "Framer Motion"],
    year: "2024",
    color: "#BE4C00",
    image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1500&auto=format&fit=crop"
  }
];

const ProjectCard = ({ project, index, progress }: { project: any, index: number, progress: any }) => {
  const targetScale = 1 - ((projects.length - index) * 0.05);
  const scale = useTransform(progress, [index * 0.25, 1], [1, targetScale]);

  return (
    <div className="h-screen w-full flex items-center justify-center sticky top-0">
      <motion.div 
        style={{ scale, top: `calc(-5vh + ${index * 25}px)` }}
        className="w-[90%] max-w-6xl aspect-[4/3] md:aspect-[16/9] relative rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row bg-[#111]"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        
        {/* Project Image */}
        <img 
          src={project.image} 
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />

        {/* Content */}
        <div className="relative z-20 h-full w-full p-8 md:p-16 flex flex-col justify-end">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm font-mono bg-black/50 px-3 py-1 rounded-full text-white/80 backdrop-blur-md">
              0{project.id}
            </span>
            <span className="text-sm tracking-widest uppercase text-white/80 font-bold" style={{ color: project.color }}>
              {project.category}
            </span>
          </div>

          <h3 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter">
            {project.title}
          </h3>
          
          <p className="text-white/70 max-w-xl text-lg mb-8 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tools.map((tool: string) => (
              <span key={tool} className="text-xs px-3 py-1 border border-white/20 rounded-full text-white/60">
                {tool}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-white/90 transition-colors">
              View Case Study
            </button>
            <button className="px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors">
              Live Preview
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const Projects = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} id="projects" className="relative bg-[#0C0C0C] pb-32">
      <div className="sticky top-0 h-screen flex items-center justify-center -z-10 opacity-20 pointer-events-none">
        <h2 className="text-[15vw] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-[#0C0C0C]">
          PROJECTS
        </h2>
      </div>

      <div className="relative z-10 mt-[-100vh]">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
};
