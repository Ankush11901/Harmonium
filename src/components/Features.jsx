import { motion } from 'framer-motion';

const features = [
  {
    title: 'Handcrafted Excellence',
    description: 'Every harmonium is built by hand over 4–6 weeks by our master craftsmen, ensuring unparalleled quality and devotion to detail.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: 'Precision Tuning',
    description: 'Each brass reed is individually tuned by ear to deliver pitch-perfect accuracy across every octave. A=440Hz standard.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
  {
    title: 'Sustainably Sourced',
    description: 'Responsibly sourced teak, rosewood, and walnut from certified suppliers. Natural lacquer finishes, free from toxic chemicals.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8c.7-1 1-2.2 1-3.5C18 2.6 16.4 1 14.5 1c-.5 0-1 .1-1.5.3C12.4 1.1 11.7 1 11 1 7.7 1 5 3.7 5 7c0 .9.2 1.7.5 2.5" />
        <path d="M12 22c4.97 0 9-2.24 9-5v-3c0-2.76-4.03-5-9-5s-9 2.24-9 5v3c0 2.76 4.03 5 9 5z" />
        <path d="M3 14c0 2.76 4.03 5 9 5s9-2.24 9-5" />
      </svg>
    ),
  },
  {
    title: 'Lifetime Warranty',
    description: 'We stand behind every instrument. All harmoniums come with a lifetime warranty on craftsmanship and structural integrity.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Worldwide Shipping',
    description: 'Custom-built protective casing for global delivery. Free shipping across India; international delivery in 7–14 days.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: 'Custom Commissions',
    description: 'Choose your wood, key range, reed type, and finish for a one-of-a-kind instrument crafted to your exact specifications.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Features() {
  return (
    <section id="features" className="relative py-32" style={{ background: '#050505' }}>
      {/* Decorative top line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-[#C9A227]/15" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-[11px] tracking-[0.4em] uppercase text-[#C9A227]/50 mb-4">
            Why Choose Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#e8e0d4] mb-6">
            The <span className="text-gradient-gold italic">art</span> behind every note
          </h2>
          <p className="text-white/25 max-w-lg mx-auto leading-relaxed">
            We don't just build harmoniums — we craft legacies.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              className="glass-panel rounded-2xl p-8 group hover:border-[#C9A227]/15 transition-colors duration-700"
            >
              {/* Icon */}
              <div className="w-11 h-11 rounded-xl bg-[#C9A227]/[0.06] border border-[#C9A227]/10 flex items-center justify-center text-[#C9A227]/50 mb-5 group-hover:text-[#C9A227] group-hover:border-[#C9A227]/20 transition-colors duration-500">
                {feature.icon}
              </div>
              <h3 className="font-serif text-xl font-medium text-[#e8e0d4] mb-3 group-hover:text-[#C9A227] transition-colors duration-500">
                {feature.title}
              </h3>
              <p className="text-white/30 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A227]/8 to-transparent" />
    </section>
  );
}
