import { motion } from 'framer-motion';

export const MarqueeGallery = () => {
  // Using placeholders since original 21 GIFs were not provided
  const row1 = Array.from({ length: 10 }).map((_, i) => `https://picsum.photos/seed/row1-${i}/420/270`);
  const row2 = Array.from({ length: 10 }).map((_, i) => `https://picsum.photos/seed/row2-${i}/420/270`);

  return (
    <section className="py-24 overflow-hidden bg-[#0C0C0C] relative">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0C0C0C] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0C0C0C] to-transparent z-10 pointer-events-none" />

      {/* Row 1 - Moves Right to Left */}
      <div className="flex w-[200%] mb-8">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 40, repeat: Infinity }}
          className="flex gap-8 px-4"
        >
          {[...row1, ...row1].map((src, i) => (
            <div key={i} className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl overflow-hidden group">
              <img 
                src={src} 
                alt="Motion Graphics" 
                className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out" 
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Row 2 - Moves Left to Right */}
      <div className="flex w-[200%]">
        <motion.div
          animate={{ x: ["-50%", "0%"] }}
          transition={{ ease: "linear", duration: 35, repeat: Infinity }}
          className="flex gap-8 px-4"
        >
          {[...row2, ...row2].map((src, i) => (
            <div key={i} className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl overflow-hidden group">
              <img 
                src={src} 
                alt="Motion Graphics" 
                className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out" 
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
