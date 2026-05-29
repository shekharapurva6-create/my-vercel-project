import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useEffect, useState } from 'react';

export const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 1000); // Wait for animations to finish before unmounting
          return 100;
        }
        return prev + 2;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [onComplete]);

  const letterVariants: Variants = {
    initial: { y: 50, opacity: 0, filter: "blur(10px)" },
    animate: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: [0.6, 0.01, -0.05, 0.95] as any,
      },
    }),
    exit: {
      y: -50,
      opacity: 0,
      filter: "blur(10px)",
      transition: { duration: 0.8, ease: "easeInOut" },
    }
  };

  const name = "APURVA".split("");

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0C0C0C] overflow-hidden"
      exit={{ y: "-100vh", transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}
    >
      {/* Background Radial Glow */}
      <motion.div
        className="absolute w-[80vw] h-[80vw] rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7621B0 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="flex overflow-hidden relative z-10">
        {name.map((letter, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={letterVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-7xl md:text-9xl font-black tracking-widest text-transparent bg-clip-text"
            style={{
              backgroundImage: 'linear-gradient(180deg, #D7E2EA 0%, #646973 100%)',
            }}
          >
            {letter}
          </motion.span>
        ))}
      </div>

      {/* Progress Line */}
      <motion.div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 w-64 h-[2px] bg-white/10 rounded-full overflow-hidden"
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-[#B600A8] to-[#BE4C00]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "linear" }}
        />
      </motion.div>
    </motion.div>
  );
};
