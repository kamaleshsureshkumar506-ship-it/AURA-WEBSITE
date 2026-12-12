import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Screenshots } from './components/Screenshots';
import { DownloadSection } from './components/DownloadSection';
import { ChangelogSection } from './components/ChangelogSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-amoled text-aura-text">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Screenshots />
        <DownloadSection />
        <ChangelogSection />
      </main>
      <Footer />
    </div>
  );
}
