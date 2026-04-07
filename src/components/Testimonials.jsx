import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Pandit Raghunath Sharma',
    role: 'Classical Vocalist, Jaipur',
    quote: 'The Raga Master has been my stage companion for five years. The tone is rich, the bellows responsive, and it has only gotten better with age.',
    image: 'https://i.pravatar.cc/150?img=33',
  },
  {
    name: 'Aisha Khan',
    role: 'Music Teacher, Mumbai',
    quote: 'I ordered the Sangeet Yatra for my students — lightweight, perfectly tuned, and durable enough for daily use. The best portable harmonium I have come across.',
    image: 'https://i.pravatar.cc/150?img=47',
  },
  {
    name: 'Gurudev Singh',
    role: 'Kirtan Artist, Amritsar',
    quote: 'The Bhakti Dhun was built for devotion. I play 3–4 hour kirtan sessions and the bellows never tire. The warm tone fills the entire gurudwara.',
    image: 'https://i.pravatar.cc/150?img=53',
  },
  {
    name: 'Dr. Meera Desai',
    role: 'Ethnomusicologist, Delhi',
    quote: 'Their Sur Samrat is the finest scale-changer I have studied — museum-quality artistry with concert-grade performance.',
    image: 'https://i.pravatar.cc/150?img=23',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 overflow-hidden" style={{ background: '#0a0804' }}>
      {/* Warm glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#C9A227]/[0.02] rounded-full blur-[150px]" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-[11px] tracking-[0.4em] uppercase text-[#C9A227]/50 mb-4">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#e8e0d4] mb-6">
            Voices of our <span className="text-gradient-gold italic">musicians</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="glass-panel rounded-2xl p-8 hover:border-[#C9A227]/15 transition-colors duration-700"
            >
              {/* Quote mark */}
              <span className="text-4xl font-serif text-[#C9A227]/15 leading-none block mb-4">"</span>

              <p className="text-white/40 leading-relaxed mb-8 text-[15px]">
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-[#C9A227]/15"
                />
                <div>
                  <div className="text-[#e8e0d4] text-sm font-medium">{t.name}</div>
                  <div className="text-white/20 text-xs tracking-wider">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A227]/8 to-transparent" />
    </section>
  );
}
