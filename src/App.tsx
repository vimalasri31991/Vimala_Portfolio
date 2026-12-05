import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { CurrentlyExploring } from './components/CurrentlyExploring';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#06070c] text-slate-100 flex flex-col">
      {/* Subtle Ambient Background Lighting & Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_75%)]" />
        <div className="absolute -top-40 left-1/4 w-[36rem] h-[36rem] rounded-full bg-indigo-600/15 blur-[130px]" />
        <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-sky-500/10 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 w-[32rem] h-[24rem] rounded-full bg-purple-600/10 blur-[130px]" />
      </div>

      <Navbar />

      <main className="relative z-10 flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <CurrentlyExploring />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

export default App;
