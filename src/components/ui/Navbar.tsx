import { motion } from 'framer-motion';
import { Globe, Link, MessageCircle, Mail } from 'lucide-react';
import { Magnet } from '../motion/Magnet';

export const Navbar = () => {
  const links = ['About', 'Services', 'Projects', 'Motion', 'Contact'];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.6, 0.01, -0.05, 0.95], delay: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex items-center justify-between pointer-events-none"
    >
      {/* Left Logo */}
      <div className="pointer-events-auto mix-blend-difference">
        <Magnet>
          <a href="#" className="text-xl font-bold tracking-widest text-white">AS.</a>
        </Magnet>
      </div>

      {/* Center Links (Glassmorphism) */}
      <div className="pointer-events-auto hidden md:flex items-center gap-8 glassmorphism px-8 py-3 rounded-full">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-sm uppercase tracking-wider text-white/70 hover:text-white transition-colors relative group"
          >
            {link}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
            <span className="absolute inset-0 bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </a>
        ))}
      </div>

      {/* Right Icons */}
      <div className="pointer-events-auto flex items-center gap-4">
        {[Globe, Link, MessageCircle, Mail].map((Icon, i) => (
          <Magnet key={i}>
            <a href="#" className="w-10 h-10 rounded-full glassmorphism flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all">
              <Icon size={18} />
            </a>
          </Magnet>
        ))}
      </div>
    </motion.nav>
  );
};
