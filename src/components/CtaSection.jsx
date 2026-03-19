import { MeshGradient } from '@paper-design/shaders-react';
import { meshGradientColors } from '../lib/tokens';
import { useInView } from '../lib/animations';

export default function CtaSection() {
  const [ref, visible] = useInView();

  return (
    <section className="relative w-full py-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <MeshGradient
          colors={meshGradientColors}
          distortion={0.4}
          swirl={0.15}
          grainMixer={0}
          grainOverlay={0.15}
          speed={0.15}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />
      </div>

      <div className="absolute inset-0 z-[1] bg-warm-dark/40" />

      <div ref={ref} className="relative z-[2] text-center max-w-xl mx-auto px-6">
        <h2 className={`reveal ${visible ? 'visible' : ''} font-headline text-3xl md:text-4xl lg:text-5xl text-white leading-tight tracking-tight mb-4`}>
          Join 12,000+ investors.
        </h2>
        <p className={`reveal reveal-d1 ${visible ? 'visible' : ''} text-base text-white/70 mb-10 max-w-md mx-auto leading-relaxed`}>
          One email. Every morning. The only market briefing you'll actually read.
        </p>

        <div className={`reveal reveal-d2 ${visible ? 'visible' : ''} flex flex-col sm:flex-row gap-3 max-w-md mx-auto`}>
          <input
            type="email"
            placeholder="you@example.com"
            className="flex-1 px-4 py-3.5 text-sm rounded-md bg-white/95 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all placeholder:text-text-muted"
          />
          <button className="px-7 py-3.5 text-sm font-semibold text-warm-dark bg-white hover:bg-white/90 rounded-md transition-colors whitespace-nowrap cursor-pointer active:scale-[0.97]">
            Subscribe Free
          </button>
        </div>

        <p className={`reveal reveal-d3 ${visible ? 'visible' : ''} text-xs text-white/50 mt-4`}>
          No spam · No cost · Unsubscribe anytime
        </p>
      </div>
    </section>
  );
}
