import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  { num: '01', title: 'Discovery', desc: 'Understanding the core vision and objectives.' },
  { num: '02', title: 'Research', desc: 'Analyzing trends, audience, and technical feasibility.' },
  { num: '03', title: 'Concept', desc: 'Ideation and moodboarding the visual direction.' },
  { num: '04', title: 'Design', desc: 'Crafting the 3D assets and UI elements.' },
  { num: '05', title: 'Motion', desc: 'Bringing elements to life with cinematic animation.' },
  { num: '06', title: 'Polish', desc: 'Refining lighting, textures, and interactions.' },
  { num: '07', title: 'Delivery', desc: 'Finalizing the build for production.' },
];

export const Timeline = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 px-6 bg-[#0C0C0C] relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black mb-24 tracking-tighter text-center">
          CREATIVE WORKFLOW
        </h2>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2" />
          
          {/* Animated Progress Line */}
          <motion.div 
            style={{ height: lineHeight }}
            className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-[#B600A8] to-[#BE4C00] -translate-x-1/2 shadow-[0_0_15px_#B600A8]" 
          />

          <div className="flex flex-col gap-16">
            {steps.map((step, i) => (
              <motion.div 
                key={step.num}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2 flex flex-col pl-12 md:pl-0">
                  <div className={`p-8 glassmorphism rounded-3xl border border-white/5 hover:border-[#B600A8]/50 transition-colors group relative ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#7621B0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
                    
                    <span className="text-[#BE4C00] font-mono text-sm tracking-widest block mb-2 relative z-10">Step {step.num}</span>
                    <h3 className="text-2xl font-bold text-white mb-2 relative z-10">{step.title}</h3>
                    <p className="text-white/60 relative z-10">{step.desc}</p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#0C0C0C] border-2 border-white/20 flex items-center justify-center z-10">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.4, duration: 0.5, type: "spring" }}
                    className="w-3 h-3 rounded-full bg-[#B600A8] shadow-[0_0_10px_#B600A8]" 
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
