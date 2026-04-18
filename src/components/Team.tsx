import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone } from 'lucide-react';

const team = [
  { name: 'Mr. Kunal Bhagania', role: 'Founder & CEO', phone: '+91 98161 70041', initials: 'KB' },
  { name: 'Mr. Vikrant', role: 'Co-Founder', phone: '+91 88941 55674', initials: 'V' },
  { name: 'Mr. Aryan Bhagania', role: 'Managing Director', phone: '+91 98058 70919', initials: 'AB' },
];

export default function Team() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="team" className="py-32 md:py-48 bg-cream">
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-28 max-w-2xl mx-auto"
        >
          <span className="font-mono text-[11px] text-gold tracking-[0.25em] uppercase">Leadership</span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] text-ink mt-4 leading-[1.1]">Our Team</h2>
          <p className="mt-6 text-graphite text-base leading-relaxed">
            Line Producers based in Himachal Pradesh, serving all of North India.
          </p>
        </motion.div>

        {/* Team cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
              className="group text-center p-12 bg-cream-dark rounded-3xl border border-transparent hover:border-gold/20 hover:-translate-y-1.5 hover:shadow-lg transition-all duration-400"
            >
              <div className="w-32 h-32 mx-auto mb-8 bg-sand rounded-3xl flex items-center justify-center group-hover:bg-gold/10 transition-colors duration-300">
                <span className="font-heading text-4xl text-graphite group-hover:text-gold transition-colors duration-300">
                  {member.initials}
                </span>
              </div>

              <h3 className="text-ink text-xl font-semibold">{member.name}</h3>
              <p className="text-gold text-sm font-mono tracking-wider mt-3">{member.role}</p>

              <a
                href={`tel:${member.phone.replace(/\s/g, '')}`}
                className="mt-6 inline-flex items-center gap-2 text-graphite hover:text-ink transition-colors text-sm"
              >
                <Phone size={14} />
                {member.phone}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
