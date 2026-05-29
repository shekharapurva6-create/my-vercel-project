import { ArrowUp } from 'lucide-react';
import { Magnet } from '../motion/Magnet';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0C0C0C] pt-20 pb-10 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-2xl font-black tracking-tighter text-white">APURVA SHEKHAR</span>
          <span className="text-sm text-white/40 tracking-widest uppercase">3D Creator & Designer</span>
        </div>

        <div className="flex items-center gap-6">
          {['Twitter', 'Instagram', 'Dribbble', 'LinkedIn'].map((social) => (
            <a key={social} href="#" className="text-sm text-white/60 hover:text-white transition-colors relative group">
              {social}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#B600A8] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <Magnet>
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors"
          >
            <ArrowUp size={20} />
          </button>
        </Magnet>

      </div>
      
      <div className="max-w-7xl mx-auto mt-16 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-white/30 font-mono">
        <p>&copy; {new Date().getFullYear()} APURVA SHEKHAR. ALL RIGHTS RESERVED.</p>
        <p className="mt-2 md:mt-0">DESIGNED & DEVELOPED WITH PASSION.</p>
      </div>
    </footer>
  );
};
