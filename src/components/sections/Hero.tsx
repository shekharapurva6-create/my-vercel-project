import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Magnet } from '../motion/Magnet';
import profileImg from '../../assets/profile.jpg';

export const Hero = () => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const scaleText = useTransform(scrollY, [0, 500], [1, 0.8]);
  const opacityText = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section ref={containerRef} className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Motion System */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7621B0] rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#BE4C00] rounded-full mix-blend-screen filter blur-[150px] opacity-20" />
      </motion.div>

      {/* Main Typography & Portrait Interaction */}
      <div className="relative z-10 w-full max-w-7xl px-6 mx-auto flex flex-col items-center justify-center h-full">
        
        {/* Layered Typography */}
        <motion.div 
          style={{ scale: scaleText, opacity: opacityText, y: y2 }}
          className="relative w-full flex justify-center items-center"
        >
          {/* Portrait Masked by Typography */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0, filter: "blur(20px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 1 }}
            className="absolute z-20 w-[300px] h-[400px] md:w-[400px] md:h-[550px] rounded-full overflow-hidden border border-white/10"
            style={{
              boxShadow: "0 0 100px rgba(118, 33, 176, 0.3)"
            }}
          >
            <img 
              src={profileImg} 
              alt="Apurva Shekhar"
              className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
            />
          </motion.div>

          {/* Foreground Text */}
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.6, 0.01, -0.05, 0.95], delay: 1.2 }}
            className="text-[12vw] leading-none font-black text-center z-30 mix-blend-overlay tracking-tighter"
          >
            HI, I'M APURVA
          </motion.h1>
          
          {/* Background Text Outline */}
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.6, 0.01, -0.05, 0.95], delay: 1.3 }}
            className="absolute text-[12vw] leading-none font-black text-center z-10 tracking-tighter text-transparent stroke-text"
            style={{ WebkitTextStroke: "1px rgba(215, 226, 234, 0.2)" }}
          >
            HI, I'M APURVA
          </motion.h1>
        </motion.div>

      </div>

      {/* CTA Area */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-12 left-0 w-full px-8 md:px-16 flex flex-col md:flex-row items-center justify-between z-40"
      >
        <p className="text-white/60 text-sm max-w-xs mb-6 md:mb-0 uppercase tracking-widest leading-relaxed">
          a 3d creator driven by crafting striking and unforgettable projects
        </p>
        
        <Magnet>
          <button className="px-8 py-4 rounded-full text-white font-semibold tracking-wider relative overflow-hidden group">
            <span className="relative z-10">Let's Talk</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#18011F] via-[#B600A8] to-[#BE4C00] opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full" />
          </button>
        </Magnet>
      </motion.div>
    </section>
  );
};
