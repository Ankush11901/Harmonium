export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/[0.04]" style={{ background: '#050505' }}>
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <p className="font-serif text-lg text-[#e8e0d4] mb-4">
              Harmonica <span className="text-[#C9A227]">House</span>
            </p>
            <p className="text-white/20 text-sm leading-relaxed mb-6">
              Handcrafting premium harmoniums since 1987. Each instrument is a
              testament to musical excellence and artisan tradition.
            </p>
            <div className="flex gap-3">
              {['In', 'Yt', 'Fb'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 flex items-center justify-center text-[10px] text-white/20 border border-white/[0.06] hover:text-[#C9A227] hover:border-[#C9A227]/20 transition-colors duration-400"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Collection', 'Craftsmanship', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/20 text-sm hover:text-[#C9A227] transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Instruments */}
          <div>
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-6">Instruments</h4>
            <ul className="space-y-3">
              {['Classical Harmoniums', 'Portable Harmoniums', 'Scale Changers', 'Kirtan Specials', 'Custom Orders'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/20 text-sm hover:text-[#C9A227] transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-6">Workshop</h4>
            <div className="space-y-4 text-sm text-white/20">
              <p>
                42, Harmonium Lane<br />
                Old Rajinder Nagar<br />
                New Delhi, 110060
              </p>
              <p>
                <a href="tel:+911234567890" className="hover:text-[#C9A227] transition-colors">
                  +91 12345 67890
                </a>
              </p>
              <p>
                <a href="mailto:craft@harmonicahouse.in" className="hover:text-[#C9A227] transition-colors">
                  craft@harmonicahouse.in
                </a>
              </p>
              <p className="text-white/10 text-xs tracking-wider">
                Mon — Sat, 10 AM — 7 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/10 text-xs tracking-wider">
            &copy; 2026 Harmonica House
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Shipping'].map((link) => (
              <a key={link} href="#" className="text-white/10 text-xs tracking-wider hover:text-[#C9A227] transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
