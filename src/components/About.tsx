import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award } from 'lucide-react';

const stats = [
  { value: '10+', label: 'Years in the Industry' },
  { value: '500+', label: 'Projects Delivered' },
  { value: '30+', label: 'Major Clients Served' },
  { value: '6+', label: 'Content Categories' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-32 md:py-48 bg-cream">
      <div ref={ref} className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-28 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-mono text-[11px] text-gold tracking-[0.25em] uppercase">About Us</span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] text-ink mt-5 leading-[1.1]">
              A Decade of
              <br />
              Cinematic Excellence
            </h2>
            <div className="mt-10 space-y-6 text-graphite leading-[1.9] text-[15px]">
              <p>
                Sai Films Production is a Himachal Pradesh-based film line production company
                established in 2013. We specialize in managing the complete logistics and
                operations of film shoots — from scouting locations to coordinating schedules,
                managing budgets, casting, and equipment rentals.
              </p>
              <p>
                With a focus on showcasing the rich culture, breathtaking landscapes, and
                unique stories of the Himalayan region, our dedicated team works tirelessly to bring the
                director's vision to life while delivering on time and on budget.
              </p>
              <p>
                We have earned the trust of all major production houses including T-Series,
                Tips, Dharma Productions, Yash Raj Films, Zee5, Netflix, and many more.
              </p>
            </div>

            {/* IMPAA badge */}
            <div className="mt-12 inline-flex items-center gap-5 px-7 py-5 bg-cream-dark rounded-2xl border border-sand/50">
              <Award className="text-gold shrink-0" size={24} />
              <div>
                <div className="text-ink text-sm font-semibold">IMPAA Registered</div>
                <div className="text-graphite text-xs font-mono mt-0.5">Reg. No. 20993</div>
              </div>
            </div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-6 lg:gap-8"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                className="group p-10 lg:p-12 bg-cream-dark rounded-3xl border border-transparent hover:border-gold/20 hover:-translate-y-1 hover:shadow-lg transition-all duration-400 aspect-square flex flex-col justify-center"
              >
                <div className="text-6xl lg:text-7xl font-heading text-ink leading-none">{stat.value}</div>
                <div className="text-graphite text-sm mt-4 leading-snug">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
