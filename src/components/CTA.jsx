import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section className="relative py-40 overflow-hidden" style={{ background: '#050505' }}>
      {/* Central glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[500px] h-[500px] bg-[#C9A227]/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[11px] tracking-[0.4em] uppercase text-[#C9A227]/50 mb-6">
            Begin Your Journey
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-normal text-[#e8e0d4] mb-6 leading-[1.15]">
            Find your perfect
            <br />
            <span className="text-gradient-gold italic">harmonium</span>
          </h2>
          <p className="text-white/25 max-w-md mx-auto leading-relaxed mb-12">
            Whether you are a seasoned classical artist or a beginning student,
            we will help you find the instrument that resonates.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#products"
              className="px-10 py-4 text-[12px] tracking-[0.15em] uppercase font-medium bg-[#C9A227] text-[#050505] hover:bg-[#e0c068] transition-all duration-400 pulse-glow"
            >
              Browse Collection
            </a>
            <a
              href="#contact"
              className="px-10 py-4 text-[12px] tracking-[0.15em] uppercase font-medium border border-white/[0.08] text-white/40 hover:border-[#C9A227]/30 hover:text-[#C9A227] transition-all duration-400"
            >
              Custom Order
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-20 flex flex-wrap justify-center gap-8">
            {[
              'Free Shipping in India',
              'Lifetime Warranty',
              '30-Day Returns',
              'Secure Payment',
            ].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-white/20 text-[11px] tracking-wider">
                <span className="w-1 h-1 rounded-full bg-[#C9A227]/40" />
                {badge}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
