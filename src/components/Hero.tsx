import { motion } from 'framer-motion';
import { ArrowDown, MessageCircle } from 'lucide-react';
import ParticleCanvas from './ParticleCanvas';
import Logo from './Logo';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2 + 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <ParticleCanvas />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Logo */}
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" className="mb-6">
          <Logo size={80} className="mx-auto" />
        </motion.div>

        {/* Badge */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 mb-8 backdrop-blur-sm"
        >
          <div className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
          <span className="text-sm font-mono text-gold-light tracking-wider">
            EST. 2013 — IMPAA REG. 20993
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[1] tracking-tight"
        >
          We Turn Vision
          <br />
          <span className="text-gold">Into Reality</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8 text-stone text-lg md:text-xl max-w-2xl mx-auto leading-[1.6]"
        >
          Premier film line production from the heart of Himachal Pradesh.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <a
            href="#contact"
            className="px-8 py-4 bg-gold text-white font-semibold text-sm tracking-wide rounded-lg hover:bg-gold-dark transition-all duration-300 min-w-[200px] text-center"
          >
            Start a Project
          </a>
          <a
            href="https://wa.me/919805870919"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 border border-white/15 text-white text-sm tracking-wide rounded-lg hover:border-gold/40 hover:text-gold transition-all duration-300 min-w-[200px] justify-center backdrop-blur-sm"
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-20 grid grid-cols-3 gap-12 max-w-md mx-auto"
        >
          {[
            { value: '10+', label: 'Years' },
            { value: '500+', label: 'Projects' },
            { value: '30+', label: 'Clients' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-heading text-white">{stat.value}</div>
              <div className="text-[11px] font-mono text-stone tracking-[0.2em] uppercase mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono text-stone tracking-[0.3em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ArrowDown size={16} className="text-gold/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
