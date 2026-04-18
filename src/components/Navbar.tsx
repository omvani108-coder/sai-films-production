import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { GetQuoteModal } from './ui/get-quote-modal';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#clients' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/90 backdrop-blur-xl border-b border-sand'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <Logo size={42} />
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-[13px] font-mono tracking-wide uppercase transition-colors duration-300 ${
                    scrolled ? 'text-graphite hover:text-ink' : 'text-stone hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => setQuoteOpen(true)}
                className="ml-4 px-6 py-2.5 bg-gold text-white text-[13px] font-semibold tracking-wide rounded-lg hover:bg-gold-dark transition-all duration-300 cursor-pointer"
              >
                Get Quote
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden p-2 ${scrolled ? 'text-ink' : 'text-white'}`}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-cream/95 backdrop-blur-xl border-t border-sand"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-charcoal hover:text-gold transition-colors text-lg"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    setQuoteOpen(true);
                  }}
                  className="mt-2 px-6 py-3 bg-gold text-white text-center font-semibold rounded-lg cursor-pointer"
                >
                  Get Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <GetQuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
