import { motion } from 'framer-motion';

const products = [
  {
    id: 1,
    name: 'Raga Master',
    type: 'Classical Harmonium',
    description: 'Full-size, 3.5-octave harmonium with double reed set and coupler. Built for concert-level classical performance.',
    price: '1,24,999',
    features: ['42 Keys', 'Double Reed', 'Coupler', 'Teak'],
    badge: 'Best Seller',
    image: 'https://olddelhimusic.com/cdn/shop/files/Bhava-Classic-Standard-Edition-Natural-Harmonium-Thumbnail.png?v=1742501150',
  },
  {
    id: 2,
    name: 'Sangeet Yatra',
    type: 'Portable Harmonium',
    description: 'Compact folding design with rich tone. Perfect for traveling musicians and intimate gatherings.',
    price: '64,999',
    features: ['37 Keys', 'Single Reed', 'Folding', 'Carry Case'],
    badge: 'Popular',
    image: 'https://olddelhimusic.com/cdn/shop/files/Bhava-Mini-Standard-Edition-Natural-Thumbnail.png?v=1742501009',
  },
  {
    id: 3,
    name: 'Sur Samrat',
    type: 'Scale Changer',
    description: 'Professional scale-changing harmonium with 13-scale changer mechanism. For the versatile artist.',
    price: '2,49,999',
    features: ['42 Keys', 'Triple Reed', '13 Scales', 'Rosewood'],
    badge: 'Premium',
    image: 'https://olddelhimusic.com/cdn/shop/files/Bhava-Studio-Limited-Edition-Mahogany-Harmonium-2_68f33dc2-eacd-42d2-a430-246120857643.png?v=1742562042',
  },
  {
    id: 4,
    name: 'Bhakti Dhun',
    type: 'Kirtan Special',
    description: 'Designed for devotional music and extended sessions. Robust bellows, warm and resonant tone.',
    price: '84,999',
    features: ['39 Keys', 'Double Reed', 'Extended Bellows', 'Padded'],
    badge: 'New',
    image: 'https://olddelhimusic.com/cdn/shop/files/Bhava-Lite-Concert-Teak-Edition-Harmonium-Thumbnail_02cd6902-70dd-48da-9405-640a1bcae4a8.png?v=1759421743',
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Products() {
  return (
    <section id="products" className="relative py-32" style={{ background: '#0a0804' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-[11px] tracking-[0.4em] uppercase text-[#C9A227]/50 mb-4">
            Our Collection
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#e8e0d4] mb-6">
            Instruments of <span className="text-gradient-gold italic">Legacy</span>
          </h2>
          <p className="text-white/25 max-w-xl mx-auto leading-relaxed">
            Each harmonium is meticulously handcrafted, tuned to perfection,
            and built to last generations.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={fadeUp}
              className="product-card glass-panel rounded-2xl p-6 flex flex-col group cursor-pointer"
            >
              {/* Badge */}
              <span className="self-start px-3 py-1 text-[9px] font-medium tracking-[0.2em] uppercase bg-[#C9A227]/8 text-[#C9A227]/70 border border-[#C9A227]/10 mb-6">
                {product.badge}
              </span>

              {/* Product image */}
              <div className="w-full aspect-[4/3] rounded-lg bg-gradient-to-br from-white/[0.02] to-transparent mb-6 overflow-hidden border border-white/[0.03] group-hover:border-[#C9A227]/15 transition-colors duration-700">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
              </div>

              {/* Details */}
              <h3 className="font-serif text-lg font-medium text-[#e8e0d4] group-hover:text-[#C9A227] transition-colors duration-500">
                {product.name}
              </h3>
              <p className="text-white/20 text-[10px] uppercase tracking-[0.15em] mt-1 mb-3">
                {product.type}
              </p>
              <p className="text-white/30 text-sm leading-relaxed mb-5 flex-grow">
                {product.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {product.features.map((f) => (
                  <span key={f} className="px-2 py-0.5 text-[9px] text-white/25 bg-white/[0.03] border border-white/[0.04] tracking-wide">
                    {f}
                  </span>
                ))}
              </div>

              {/* Price */}
              <div className="flex items-end justify-between pt-4 border-t border-white/[0.04]">
                <div>
                  <span className="text-[10px] text-white/20 tracking-wider">From</span>
                  <div className="text-lg font-serif text-gradient-gold">&#8377;{product.price}</div>
                </div>
                <button className="px-4 py-1.5 text-[10px] tracking-[0.15em] uppercase text-[#C9A227]/70 border border-[#C9A227]/20 hover:bg-[#C9A227] hover:text-[#050505] transition-all duration-400">
                  View
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A227]/8 to-transparent" />
    </section>
  );
}
