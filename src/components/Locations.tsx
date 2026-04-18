import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mountain, Snowflake, TreePine, Sunrise, MapPin } from 'lucide-react';

const locations = [
  { icon: Mountain, name: 'Manali & Solang Valley', desc: 'Snow-capped mountains, lush valleys, and adventure backdrops.' },
  { icon: Snowflake, name: 'Shimla & Kufri', desc: 'Colonial architecture, pine forests, and winter wonderland settings.' },
  { icon: TreePine, name: 'Dharamshala & McLeodGanj', desc: 'Tibetan culture, misty mountains, and serene monastery locations.' },
  { icon: Sunrise, name: 'Spiti Valley', desc: 'Dramatic deserts, ancient monasteries, and starlit skies.' },
  { icon: MapPin, name: 'Kasol & Parvati Valley', desc: 'River valleys, hot springs, and bohemian village settings.' },
  { icon: Mountain, name: 'Chamba & Dalhousie', desc: 'Heritage towns, meadows, and untouched natural beauty.' },
];

export default function Locations() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-32 md:py-48 bg-cream-dark">
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-28 max-w-2xl mx-auto"
        >
          <span className="font-mono text-[11px] text-gold tracking-[0.25em] uppercase">Filming Destinations</span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] text-ink mt-4 leading-[1.1]">
            Himachal Pradesh
          </h2>
          <p className="mt-6 text-graphite text-base leading-relaxed">
            From snow-covered peaks to lush green valleys — we know every corner
            and can find the perfect backdrop for your story.
          </p>
        </motion.div>

        {/* Location grid — 2 columns */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="group flex items-start gap-6 p-10 bg-cream rounded-3xl border border-sand/50 hover:border-gold/25 hover:-translate-y-1 hover:shadow-md transition-all duration-400"
            >
              <div className="p-3.5 bg-gold/10 rounded-xl shrink-0 group-hover:bg-gold/15 transition-colors">
                <loc.icon className="text-gold" size={24} />
              </div>
              <div>
                <h3 className="text-ink font-semibold text-lg mb-2">{loc.name}</h3>
                <p className="text-graphite text-sm leading-[1.75]">{loc.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 text-center"
        >
          <a
            href="#contact"
            className="inline-block px-8 py-3.5 border border-gold/30 text-gold text-sm font-semibold tracking-wide rounded-lg hover:bg-gold/10 transition-all duration-300"
          >
            Request Location Scout
          </a>
        </motion.div>
      </div>
    </section>
  );
}
