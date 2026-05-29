import { motion } from 'framer-motion';
import { useRef } from 'react';

const skills = [
  { category: 'Design', items: ['UI/UX', 'Branding', 'Graphic Design', 'Typography'], radius: 150, duration: 20 },
  { category: 'Motion', items: ['Framer Motion', 'After Effects', 'Cinema 4D', 'Blender'], radius: 250, duration: 25 },
  { category: 'Development', items: ['React', 'Three.js', 'Vite', 'Tailwind CSS'], radius: 350, duration: 30 },
  { category: 'AI Tools', items: ['Midjourney', 'Stable Diffusion', 'Runway', 'ChatGPT'], radius: 450, duration: 35 },
];

export const SkillsUniverse = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative h-screen bg-[#0C0C0C] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#18011F] via-[#0C0C0C] to-[#0C0C0C] opacity-50 pointer-events-none" />

      <div className="z-10 text-center absolute">
        <h2 className="text-3xl font-bold tracking-widest bg-clip-text text-transparent bg-gradient-to-b from-white to-white/30">
          SKILLS UNIVERSE
        </h2>
      </div>

      <div ref={containerRef} className="relative w-[1000px] h-[1000px] flex items-center justify-center scale-50 md:scale-75 lg:scale-100">
        {/* Core Node */}
        <div className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-[#B600A8] to-[#BE4C00] shadow-[0_0_50px_rgba(182,0,168,0.5)] z-20" />

        {skills.map((orbit, i) => (
          <div key={i} className="absolute flex items-center justify-center">
            {/* Orbital Ring */}
            <div 
              className="absolute rounded-full border border-white/5"
              style={{ width: orbit.radius * 2, height: orbit.radius * 2 }}
            />
            
            {/* Orbiting Items */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: orbit.duration, repeat: Infinity, ease: "linear" }}
              className="absolute w-full h-full flex items-center justify-center"
            >
              {orbit.items.map((item, j) => {
                const angle = (j / orbit.items.length) * Math.PI * 2;
                const x = Math.cos(angle) * orbit.radius;
                const y = Math.sin(angle) * orbit.radius;

                return (
                  <motion.div
                    key={j}
                    className="absolute"
                    style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
                    whileHover={{ scale: 1.2, zIndex: 50 }}
                  >
                    <div className="glassmorphism px-4 py-2 rounded-full whitespace-nowrap -translate-x-1/2 -translate-y-1/2 text-sm text-white/80 hover:text-white hover:border-[#B600A8]/50 transition-colors shadow-[0_0_15px_rgba(0,0,0,0.5)] cursor-default">
                      {item}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};
