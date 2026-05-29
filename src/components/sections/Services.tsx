import { motion } from 'framer-motion';

const services = [
  { id: '01', title: '3D Modeling' },
  { id: '02', title: 'Rendering' },
  { id: '03', title: 'Motion Design' },
  { id: '04', title: 'Branding' },
  { id: '05', title: 'Web Design' },
  { id: '06', title: 'Video Editing' },
  { id: '07', title: 'AI Visual Production' },
];

export const Services = () => {
  return (
    <section id="services" className="bg-[#D7E2EA] text-[#0C0C0C] rounded-t-[3rem] py-32 px-6 relative z-20 mt-[-2rem]">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10vw] font-black leading-none tracking-tighter mb-24"
        >
          SERVICES
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="group cursor-pointer border-b border-[#0C0C0C]/10 pb-8 relative"
            >
              {/* Hover highlight line */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#0C0C0C] transition-all duration-500 group-hover:w-full" />
              
              <div className="flex flex-col gap-4">
                <span className="text-sm font-bold tracking-widest text-[#0C0C0C]/50 group-hover:text-[#B600A8] transition-colors">
                  {service.id} —
                </span>
                <h3 className="text-3xl font-bold group-hover:translate-x-4 transition-transform duration-500">
                  {service.title}
                </h3>
              </div>

              {/* Reveal Mask on Hover */}
              <div className="absolute inset-0 bg-[#0C0C0C] text-[#D7E2EA] p-8 -translate-y-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-500 rounded-2xl z-10 shadow-2xl flex flex-col justify-between">
                <span className="text-sm tracking-widest text-white/50">{service.id}</span>
                <p className="text-xl font-medium mt-4">Creating highly immersive and visual systems for {service.title.toLowerCase()}.</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
