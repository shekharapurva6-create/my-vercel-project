import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Elena Rostova",
    role: "Creative Director, VRTX",
    text: "Apurva's motion work is unparalleled. The cinematic quality he brought to our campaign completely redefined our brand identity."
  },
  {
    name: "Marcus Chen",
    role: "Founder, Syncro",
    text: "Working with Apurva is like seeing the future. The 3D environments he created for our product launch were stunningly immersive."
  },
  {
    name: "Sarah Jenkins",
    role: "Head of Design, Kinetix",
    text: "He blends technical precision with an incredible eye for aesthetics. The final deliverables blew our expectations out of the water."
  }
];

export const Testimonials = () => {
  return (
    <section className="py-32 bg-[#0C0C0C] relative overflow-hidden flex flex-col items-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-96 bg-[#7621B0]/20 rounded-full blur-[150px] pointer-events-none" />

      <h2 className="text-sm tracking-[0.5em] text-white/50 mb-16 uppercase relative z-10">Client Feedback</h2>

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10 h-[500px] flex items-center justify-center">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            drag
            dragConstraints={{ left: -200, right: 200, top: -100, bottom: 100 }}
            whileDrag={{ scale: 1.05, zIndex: 50, cursor: "grabbing" }}
            initial={{ 
              x: (i - 1) * 200, 
              y: i === 1 ? -40 : 40,
              rotate: (i - 1) * 5,
              opacity: 0
            }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            className="absolute w-[350px] glassmorphism p-8 rounded-3xl cursor-grab shadow-2xl backdrop-blur-xl border border-white/10"
          >
            <p className="text-lg text-white/80 leading-relaxed mb-6">"{t.text}"</p>
            <div>
              <p className="font-bold text-white">{t.name}</p>
              <p className="text-sm text-[#B600A8] font-mono mt-1">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
