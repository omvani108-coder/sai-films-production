import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Services from './components/Services';
import Clients from './components/Clients';
import Process from './components/Process';
import Locations from './components/Locations';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Clients />
      <Process />
      <Locations />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}
