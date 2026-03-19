export default function Footer() {
  return (
    <footer className="py-10 px-6 bg-white border-t border-separator">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-baseline gap-2">
          <span className="font-headline text-base text-text-primary tracking-tight">The Signal</span>
          <span className="text-[10px] uppercase tracking-[2px] text-text-muted">by TradeAlgo</span>
        </div>

        <div className="flex items-center gap-6 text-xs text-text-muted">
          <a href="#" className="hover:text-text-secondary transition-colors">Privacy</a>
          <a href="#" className="hover:text-text-secondary transition-colors">Terms</a>
          <a href="#" className="hover:text-text-secondary transition-colors">Unsubscribe</a>
        </div>

        <p className="text-xs text-text-muted">
          © TradeAlgo {new Date().getFullYear()}
        </p>
      </div>

      <div className="max-w-5xl mx-auto mt-6">
        <p className="text-[10px] text-text-muted/70 leading-relaxed text-center sm:text-left max-w-2xl">
          The Signal is for informational purposes only and does not constitute personalized financial advice.
          Past performance does not guarantee future results.
        </p>
      </div>
    </footer>
  );
}
