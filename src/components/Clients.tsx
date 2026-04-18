import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const featured = ['Yash Raj Films', 'T-Series', 'Dharma Productions', 'Netflix', 'Zee5', 'Viacom18 Studios'];
const others = [
  'Tips Industries', 'Zee Music Co.', 'Sony Music', 'Balaji Telefilms',
  'Realme', 'VYRL Originals', 'Speed Records', 'Times Music',
  'Desi Music Factory', 'White Hill Beats', 'Ishtar Punjabi', 'DM Films',
];

export default function Clients() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="clients" className="py-32 md:py-48 bg-cream">
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-28 max-w-2xl mx-auto"
        >
          <span className="font-mono text-[11px] text-gold tracking-[0.25em] uppercase">Trusted By The Best</span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] text-ink mt-4 leading-[1.1]">
            Clients We've Served
          </h2>
          <p className="mt-6 text-graphite text-base leading-relaxed">
            A decade of partnerships with India's most respected production houses,
            music labels, and streaming platforms.
          </p>
        </motion.div>

        {/* Featured clients — 3 columns, big cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {featured.map((client, i) => (
            <motion.div
              key={client}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05 * i }}
              className="group flex items-center justify-center py-12 px-8 bg-cream-dark rounded-2xl border border-sand/50 hover:border-gold/25 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <span className="text-ink font-semibold text-base text-center tracking-wide group-hover:text-gold transition-colors">
                {client}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Other clients — clean text list */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="font-mono text-[10px] text-stone tracking-[0.25em] uppercase mb-8">And Many More</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 max-w-3xl mx-auto">
            {others.map((client) => (
              <span
                key={client}
                className="text-stone hover:text-charcoal transition-colors text-sm cursor-default"
              >
                {client}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
