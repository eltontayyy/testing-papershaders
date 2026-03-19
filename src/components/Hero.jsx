import { GrainGradient } from '@paper-design/shaders-react';
import { useInView } from '../lib/animations';

const stats = [
  { value: '12,000+', label: 'Investors subscribed' },
  { value: '94%', label: 'Average open rate' },
  { value: '6:30am', label: 'Delivered daily, ET' },
];

export default function Hero() {
  const [heroRef, heroVisible] = useInView({ threshold: 0.05 });
  const [statsRef, statsVisible] = useInView({ threshold: 0.2 });

  return (
    <section className="relative w-full overflow-hidden">
      {/* GrainGradient — no JS parallax, just static background */}
      <div className="absolute inset-0 z-0">
        <GrainGradient
          colors={['#c6750c', '#beae60', '#d7cbc6']}
          colorBack="#f2f2f2"
          softness={0.89}
          intensity={0.5}
          noise={0.09}
          shape="wave"
          speed={0.44}
          scale={2.0}
          rotation={160}
          offsetX={-0.26}
          offsetY={-0.2}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />
      </div>

      {/* Soft top overlay */}
      <div className="absolute inset-x-0 top-0 h-24 z-[1] bg-gradient-to-b from-white/20 to-transparent" />

      {/* Mobile readability: stronger fade from mid-section down to clear text zone */}
      <div className="absolute inset-x-0 top-[40%] bottom-0 z-[1] bg-gradient-to-b from-transparent via-white/70 to-white sm:top-[55%] sm:via-white/40" />

      {/* Hero content — blur reveal with stagger */}
      <div ref={heroRef} className="relative z-[2] text-center max-w-2xl mx-auto px-6 pt-32 pb-20">
        <p className={`reveal ${heroVisible ? 'visible' : ''} text-xs uppercase tracking-[3px] text-text-muted font-medium mb-6`}>
          Daily Market Intelligence
        </p>

        <h1 className={`reveal reveal-d1 ${heroVisible ? 'visible' : ''} font-headline text-5xl md:text-6xl lg:text-[4.5rem] text-text-primary leading-[1.08] tracking-tight mb-6`}>
          Markets move fast.
          <br />
          Your edge arrives
          <br />
          at 6:30am.
        </h1>

        <p className={`reveal reveal-d2 ${heroVisible ? 'visible' : ''} text-lg text-text-secondary mb-10 max-w-lg mx-auto leading-relaxed`}>
          AI-powered market intelligence for investors who'd rather read the
          analysis than run it.
        </p>

        <div className={`reveal reveal-d3 ${heroVisible ? 'visible' : ''} flex flex-col sm:flex-row gap-3 max-w-md mx-auto`} id="subscribe">
          <input
            type="email"
            placeholder="you@example.com"
            className="flex-1 px-4 py-3.5 text-sm border border-separator rounded-md bg-white/90 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all placeholder:text-text-muted"
          />
          <button className="px-7 py-3.5 text-sm font-semibold text-white bg-warm-dark hover:bg-warm-mid rounded-md transition-colors whitespace-nowrap cursor-pointer active:scale-[0.97]">
            Subscribe
          </button>
        </div>

        <p className={`reveal reveal-d4 ${heroVisible ? 'visible' : ''} text-xs text-text-muted mt-4`}>
          Free · Daily · Unsubscribe anytime
        </p>
      </div>

      {/* Stats — staggered reveal */}
      <div ref={statsRef} className="relative z-[2] max-w-4xl mx-auto px-6 pb-28 sm:pb-36">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 text-center">
          {stats.map((stat, i) => (
            <div key={stat.label} className={`reveal reveal-d${i + 1} ${statsVisible ? 'visible' : ''}`}>
              <p className="text-3xl sm:text-4xl font-headline text-text-primary tracking-tight mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-text-secondary font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 z-[1] bg-gradient-to-b from-transparent to-white" />
    </section>
  );
}
