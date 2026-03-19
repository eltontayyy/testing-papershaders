import { GrainGradient } from '@paper-design/shaders-react';

const stats = [
  { value: '12,000+', label: 'Investors subscribed' },
  { value: '94%', label: 'Average open rate' },
  { value: '6:30am', label: 'Delivered daily, ET' },
];

export default function SocialProof() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* GrainGradient shader background — tall, fills visual space */}
      <div className="absolute inset-0 z-0">
        <GrainGradient
          colors={['#c6750c', '#beae60', '#d7cbc6']}
          colorBack="#f2f2f2"
          softness={0.89}
          intensity={0.5}
          noise={0.13}
          shape="wave"
          speed={0.44}
          scale={2.0}
          rotation={160}
          offsetX={-0.26}
          offsetY={0}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />
      </div>

      {/* Content — generous vertical padding to make section feel expansive */}
      <div className="relative z-[2] max-w-4xl mx-auto px-6 py-28 sm:py-36">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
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

      {/* Bottom fade — blends GrainGradient into white Features section below */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-[1] bg-gradient-to-b from-transparent to-white" />
    </section>
  );
}
