import { useInView } from '../lib/animations';

export default function NewsletterPreview() {
  const [headRef, headVisible] = useInView();
  const [cardRef, cardVisible] = useInView();

  return (
    <section className="py-20 px-6 bg-bg-primary">
      <div className="max-w-5xl mx-auto">
        <div ref={headRef}>
          <p className={`reveal ${headVisible ? 'visible' : ''} text-xs uppercase tracking-[3px] text-text-muted font-medium text-center mb-3`}>
            Inside The Signal
          </p>
          <h2 className={`reveal reveal-d1 ${headVisible ? 'visible' : ''} font-headline text-3xl md:text-4xl text-text-primary text-center tracking-tight mb-14`}>
            What lands in your inbox.
          </h2>
        </div>

        <div ref={cardRef} className={`reveal-scale ${cardVisible ? 'visible' : ''} max-w-[560px] mx-auto bg-white rounded-sm shadow-[0_2px_24px_rgba(0,0,0,0.06)] overflow-hidden`}>
          <div className="h-[3px] bg-warm-dark" />

          <div className="bg-warm-dark px-8 py-5 flex justify-between items-baseline">
            <div className="flex items-baseline gap-2.5">
              <span className="font-headline text-base text-white/90 tracking-tight">The Signal</span>
              <span className="text-[9px] uppercase tracking-[2px] text-white/50">by TradeAlgo</span>
            </div>
            <span className="text-[9px] uppercase tracking-[2px] text-white/50">Mar 19, 2026</span>
          </div>

          <div className="px-8 py-7">
            <p className="text-xs text-text-secondary mb-1.5">
              Breadth is doing the heavy lifting behind this rally.
            </p>
            <h3 className="font-semibold text-[22px] leading-tight text-text-primary tracking-tight mb-4">
              A broad rally is<br />accelerating.
            </h3>

            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-2.5 h-2.5 rounded-full bg-green-600" />
              <span className="text-[11px] font-bold uppercase tracking-wide text-text-primary">Bullish / Accelerating</span>
              <span className="text-[11px] text-text-secondary">— 78% of SPY above 50-day MA</span>
            </div>

            <div className="space-y-3">
              <p className="text-[13px] text-text-secondary leading-relaxed">
                Three sectors hit 52-week highs before lunch.{' '}
                <span className="inline-block bg-sand px-1.5 py-0.5 rounded text-[11px] font-bold text-text-primary">XLK</span>,{' '}
                <span className="inline-block bg-sand px-1.5 py-0.5 rounded text-[11px] font-bold text-text-primary">XLI</span>, and{' '}
                <span className="inline-block bg-sand px-1.5 py-0.5 rounded text-[11px] font-bold text-text-primary">XLF</span>{' '}
                are all pushing into fresh territory — and the breadth underneath is what makes this feel real…
              </p>
            </div>

            <div className="h-16 bg-gradient-to-b from-transparent to-white mt-2" />

            <p className="text-center text-xs text-text-muted mt-2 italic">
              This is a preview. Subscribe to read the full edition.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
