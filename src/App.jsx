import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/30 selection:text-slate-800">
      <Navbar />
      <main>
        <Hero />
        <div className="py-8"></div>
        <Features />
      </main>
      <Footer />
    </div>
  );
}

export default App;
