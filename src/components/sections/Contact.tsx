import { motion } from 'framer-motion';
import { Magnet } from '../motion/Magnet';

export const Contact = () => {
  return (
    <section id="contact" className="relative min-h-screen flex items-center justify-center bg-[#0C0C0C] py-32 px-6 overflow-hidden">
      {/* Animated Gradient Orb Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] rounded-full blur-[100px] bg-gradient-to-tr from-[#18011F] via-[#B600A8] to-[#BE4C00] opacity-30"
        />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">
        
        {/* Left Typography */}
        <div className="w-full md:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tighter mb-8"
          >
            LET'S BUILD <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B600A8] to-[#BE4C00]">SOMETHING INCREDIBLE</span>
          </motion.h2>
          <p className="text-white/60 text-lg max-w-md mb-8">
            Ready to bring your vision to life? Drop me a message and let's discuss your next project.
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 text-white/80">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5">
                <span className="font-mono text-sm">📞</span>
              </div>
              <a href="tel:7488373709" className="text-lg font-medium hover:text-[#B600A8] transition-colors">7488373709</a>
            </div>

            <div className="flex items-center gap-4 text-white/80">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5">
                <span className="font-mono text-sm">✉️</span>
              </div>
              <a href="mailto:shekharapurva6@gmail.com" className="text-lg font-medium hover:text-[#B600A8] transition-colors">shekharapurva6@gmail.com</a>
            </div>

            <div className="flex items-center gap-4 text-white/80">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5">
                <span className="font-mono text-sm">📸</span>
              </div>
              <a href="https://www.instagram.com/shekharapurv6/" target="_blank" rel="noopener noreferrer" className="text-lg font-medium hover:text-[#B600A8] transition-colors">Instagram</a>
            </div>

            <div className="flex items-center gap-4 text-white/80">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5">
                <span className="font-mono text-sm">💼</span>
              </div>
              <a href="https://www.linkedin.com/in/apurva-shekhar-44901538a/?skipRedirect=true" target="_blank" rel="noopener noreferrer" className="text-lg font-medium hover:text-[#B600A8] transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>

        {/* Right Glassmorphism Form */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 glassmorphism p-8 md:p-12 rounded-[2rem] border border-white/10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
          
          <form className="relative z-10 flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-mono tracking-widest uppercase text-white/50 pl-2">Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#B600A8] focus:bg-white/10 transition-all"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-xs font-mono tracking-widest uppercase text-white/50 pl-2">Email</label>
              <input 
                type="email" 
                placeholder="john@example.com" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#B600A8] focus:bg-white/10 transition-all"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-xs font-mono tracking-widest uppercase text-white/50 pl-2">Message</label>
              <textarea 
                rows={4}
                placeholder="Tell me about your project..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#B600A8] focus:bg-white/10 transition-all resize-none"
              />
            </div>

            <Magnet>
              <button className="w-full mt-4 py-4 rounded-xl bg-white text-black font-bold tracking-wider uppercase overflow-hidden group relative">
                <span className="relative z-10 group-hover:text-white transition-colors duration-300">Send Message</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#B600A8] to-[#BE4C00] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </button>
            </Magnet>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
