import { useInView } from '../lib/animations';

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-accent">
        <circle cx="14" cy="14" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14 4v3M14 21v3M4 14h3M21 14h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Market Regime Detection',
    description:
      'Know whether you\'re in a bull, bear, or rotation market before you check a single ticker. Updated every morning.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-accent">
        <rect x="4" y="8" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 15l4 -3 3 2 5 -4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Ticker Analysis',
    description:
      'Specific tickers called out with context — what moved, why it matters, and what the algorithm is doing about it.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-accent">
        <path d="M7 14l5 5 9 -9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="3" y="3" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    title: 'AI Portfolio Signals',
    description:
      'See what the algorithm actually did — allocation changes, sector rotations, and cash levels — explained in plain language.',
  },
];

export default function Features() {
  const [headRef, headVisible] = useInView();
  const [gridRef, gridVisible] = useInView();

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div ref={headRef}>
          <p className={`reveal ${headVisible ? 'visible' : ''} text-xs uppercase tracking-[3px] text-text-muted font-medium text-center mb-3`}>
            What You Get
          </p>
          <h2 className={`reveal reveal-d1 ${headVisible ? 'visible' : ''} font-headline text-3xl md:text-4xl text-text-primary text-center tracking-tight mb-14`}>
            Intelligence, not noise.
          </h2>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
          {features.map((f, i) => (
            <div key={f.title} className={`reveal reveal-d${i + 1} ${gridVisible ? 'visible' : ''} flex flex-col items-start`}>
              <div className="mb-4 p-2 rounded-lg bg-off-white">
                {f.icon}
              </div>
              <h3 className="text-base font-semibold text-text-primary mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
