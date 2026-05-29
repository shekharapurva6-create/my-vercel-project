import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

export const MotionReel = () => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={containerRef} className="bg-[#0C0C0C] py-32 px-6 min-h-screen flex items-center justify-center relative z-10 rounded-t-[3rem] mt-[-2rem]">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-center">
        
        <h2 className="text-sm tracking-[0.5em] text-white/50 mb-12 uppercase text-center w-full">Motion Reel</h2>
        
        <motion.div 
          style={{ scale, opacity }}
          className="relative w-full aspect-video rounded-3xl overflow-hidden cursor-pointer group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Main Preview Image/Video */}
          <img 
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop" 
            alt="Motion Reel Preview"
            className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out"
          />

          {/* Scanline Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50 mix-blend-overlay" />

          {/* RGB Shift Blur Effect (Simulated on Hover) */}
          <div className={`absolute inset-0 bg-gradient-to-r from-red-500/20 via-transparent to-blue-500/20 mix-blend-screen blur-xl transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />

          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              animate={{ scale: isHovered ? 1.1 : 1 }}
              className="w-24 h-24 rounded-full glassmorphism flex items-center justify-center backdrop-blur-xl border border-white/20 text-white"
            >
              <div className="w-0 h-0 border-t-8 border-b-8 border-l-[14px] border-transparent border-l-white ml-2" />
            </motion.div>
          </div>

          {/* Floating Timeline UI */}
          <div className={`absolute bottom-8 left-8 right-8 flex items-center gap-4 transition-all duration-500 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <span className="text-xs font-mono text-white/80">00:00</span>
            <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden relative">
              <div className="absolute top-0 left-0 h-full w-1/3 bg-white" />
            </div>
            <span className="text-xs font-mono text-white/80">02:14</span>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
