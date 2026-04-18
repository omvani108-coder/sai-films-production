import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Clapperboard,
  Tv,
  Music,
  Globe,
  Camera,
  Megaphone,
} from 'lucide-react';

const services = [
  {
    icon: Clapperboard,
    title: 'Feature Films',
    desc: 'Complete line production for Bollywood & regional cinema — locations, crew, permits, and full logistics management.',
    tag: 'Films',
  },
  {
    icon: Tv,
    title: 'TV Serials',
    desc: 'Efficient production management for daily soaps and episodic television content across North India.',
    tag: 'Television',
  },
  {
    icon: Megaphone,
    title: 'TV Commercials',
    desc: 'Swift turnaround ad production with premium Himachal locations and top-tier crew coordination.',
    tag: 'Advertising',
  },
  {
    icon: Music,
    title: 'Music Videos',
    desc: 'Stunning visual production for music labels — from concept to final delivery in scenic Himachal Pradesh.',
    tag: 'Music',
  },
  {
    icon: Globe,
    title: 'Web Series',
    desc: 'OTT-ready production services for Netflix, Zee5, and other major streaming platforms.',
    tag: 'OTT',
  },
  {
    icon: Camera,
    title: 'Brand Films',
    desc: 'Corporate and brand storytelling with cinematic production values and breathtaking mountain backdrops.',
    tag: 'Corporate',
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="py-32 md:py-48 bg-cream-dark">
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-28 max-w-2xl mx-auto"
        >
          <span className="font-mono text-[11px] text-gold tracking-[0.25em] uppercase">What We Do</span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] text-ink mt-4 leading-[1.1]">
            Production Services
          </h2>
          <p className="mt-6 text-graphite text-base leading-relaxed">
            From pre-production to post, we handle every aspect of your shoot
            in Himachal Pradesh and across North India.
          </p>
        </motion.div>

        {/* Service cards — 2 columns on desktop, plenty of space */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              className="group p-10 lg:p-12 bg-cream rounded-3xl border border-sand/50 hover:border-gold/25 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-400"
            >
              <div className="flex items-center justify-between mb-8">
                <service.icon className="text-gold" size={36} strokeWidth={1.5} />
                <span className="font-mono text-[10px] text-stone tracking-widest uppercase bg-cream-dark px-3 py-1.5 rounded-full">
                  {service.tag}
                </span>
              </div>
              <h3 className="text-ink text-2xl font-semibold mb-4">{service.title}</h3>
              <p className="text-graphite text-[15px] leading-[1.8]">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
