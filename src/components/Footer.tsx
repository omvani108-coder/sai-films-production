import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="py-10 bg-ink border-t border-charcoal">
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Logo size={32} />
            <span className="text-stone text-sm font-mono tracking-wider">saifilmsproduction.in</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-xs font-mono text-stone">
            <a href="#about" className="hover:text-gold transition-colors">About</a>
            <a href="#services" className="hover:text-gold transition-colors">Services</a>
            <a href="#clients" className="hover:text-gold transition-colors">Clients</a>
            <a href="#team" className="hover:text-gold transition-colors">Team</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
          </div>

          {/* Copyright */}
          <div className="text-stone text-xs font-mono">
            &copy; {new Date().getFullYear()} Sai Films Production
          </div>
        </div>
      </div>
    </footer>
  );
}
