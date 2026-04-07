import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative py-40 overflow-hidden"
      style={{ background: 'linear-gradient(to bottom, #050505, #0a0804)' }}
    >
      {/* Subtle warm glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#C9A227]/[0.03] rounded-full blur-[120px]" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="text-[11px] tracking-[0.4em] uppercase text-[#C9A227]/60 mb-8">
            Handcrafted since 1987
          </p>

          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-normal leading-[1.1] mb-8 text-[#e8e0d4]">
            Where tradition meets
            <br />
            <span className="italic text-gradient-gold">melody</span>
          </h2>

          <p className="text-base md:text-lg text-white/30 max-w-xl mx-auto leading-relaxed mb-14">
            Every Harmonica House harmonium is shaped by hand over weeks of patient
            craft — from the finest teak to precision-tuned brass reeds.
            Each instrument carries a lineage of sound.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <a
              href="#products"
              className="px-8 py-4 text-[12px] tracking-[0.15em] uppercase font-medium bg-[#C9A227] text-[#050505] hover:bg-[#e0c068] transition-all duration-400"
            >
              Explore Collection
            </a>
            <a
              href="#features"
              className="px-8 py-4 text-[12px] tracking-[0.15em] uppercase font-medium border border-white/[0.08] text-white/50 hover:border-[#C9A227]/30 hover:text-[#C9A227] transition-all duration-400"
            >
              Our Craft
            </a>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-28 flex justify-center gap-16 md:gap-24"
        >
          {[
            { value: '500+', label: 'Instruments Sold' },
            { value: '37', label: 'Years of Craft' },
            { value: '12', label: 'Master Artisans' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-serif text-gradient-gold">{stat.value}</div>
              <div className="text-[10px] text-white/25 mt-2 tracking-[0.2em] uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A227]/10 to-transparent" />
    </section>
  );
}
