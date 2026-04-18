import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  {
    num: '01',
    title: 'Pre-Production',
    desc: 'Location scouting, permits, budgeting, crew assembly, and scheduling — all planned down to the last detail.',
  },
  {
    num: '02',
    title: 'Production',
    desc: 'On-ground execution with full logistics support — transport, equipment, accommodation, and daily coordination.',
  },
  {
    num: '03',
    title: 'Quality Control',
    desc: 'Rigorous oversight to ensure every shot meets the director\'s vision and production standards are maintained.',
  },
  {
    num: '04',
    title: 'Delivery',
    desc: 'Wrap management, equipment returns, location clearance, and complete handover of all production materials.',
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-32 md:py-48 bg-ink">
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-28 max-w-2xl mx-auto"
        >
          <span className="font-mono text-[11px] text-gold tracking-[0.25em] uppercase">How We Work</span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] text-white mt-4 leading-[1.1]">
            Our Process
          </h2>
          <p className="mt-6 text-stone text-base leading-relaxed">
            A streamlined production workflow honed over a decade of experience.
          </p>
        </motion.div>

        {/* Process grid — 2 columns for breathing room */}
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-20">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.12 }}
            >
              <div className="w-10 h-0.5 bg-gold mb-8" />
              <span className="font-mono text-gold text-sm tracking-wider">{step.num}</span>
              <h3 className="text-white text-2xl font-semibold mt-3 mb-4">{step.title}</h3>
              <p className="text-stone text-[15px] leading-[1.75]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
