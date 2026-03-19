import Hero from './components/Hero';
import Features from './components/Features';
import NewsletterPreview from './components/NewsletterPreview';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg-primary relative">
      {/* Paper texture overlay — lightweight CSS noise, no WebGL cost */}
      <div
        className="fixed inset-0 z-[100] pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }}
      />

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-0" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 60%, transparent 100%)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)' }}>
        <div className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
          <div className="flex items-baseline gap-2.5">
            <span className="font-headline text-xl text-text-primary tracking-tight">The Signal</span>
            <span className="text-[10px] uppercase tracking-[2px] text-text-muted font-medium hidden sm:inline">by TradeAlgo</span>
          </div>
          <a
            href="#subscribe"
            className="text-sm font-medium text-accent hover:text-accent-hover transition-colors"
          >
            Subscribe →
          </a>
        </div>
      </nav>

      {/* Page content */}
      <main className="pt-0">
        <Hero />
        <Features />
        <NewsletterPreview />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
