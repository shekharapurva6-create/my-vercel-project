import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const textOpacity = useTransform(scrollYProgress, [0.2, 0.4, 0.6], [0.2, 1, 1]);
  const yPos = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const stats = [
    { label: "Experience", value: "3+ Years" },
    { label: "Projects", value: "50+" },
    { label: "Focus", value: "AI Creative Systems" },
    { label: "Education", value: "IIT Patna" }
  ];

  return (
    <section ref={containerRef} id="about" className="relative min-h-screen py-32 px-6 flex flex-col justify-center overflow-hidden">
      {/* Decorative floating shapes */}
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [-200, 200]) }} className="absolute top-1/4 right-1/4 w-64 h-64 border border-[#B600A8]/30 rounded-full blur-[2px]" />
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [200, -200]) }} className="absolute bottom-1/4 left-1/4 w-96 h-96 border border-[#646973]/20 rounded-full blur-[4px]" />

      <div className="max-w-6xl mx-auto w-full z-10 relative">
        <h2 className="text-sm tracking-[0.5em] text-white/50 mb-12 uppercase">About Me</h2>
        
        <motion.p 
          style={{ opacity: textOpacity, y: yPos }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight max-w-5xl"
        >
          With years of experience across <span className="text-gradient">graphic design</span>, motion design, cinematic editing, branding, and <span className="text-gradient">AI-assisted creativity</span>, I specialize in building immersive digital experiences that blend storytelling with technology.
        </motion.p>

        {/* Floating Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-32">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              whileHover={{ y: -10, rotateX: 10, rotateY: 10 }}
              className="glassmorphism p-8 rounded-3xl relative group cursor-pointer border-t border-white/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#7621B0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
              <p className="text-white/50 text-sm uppercase tracking-wider mb-2 relative z-10">{stat.label}</p>
              <p className="text-2xl md:text-3xl font-bold text-white relative z-10">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
