import { tickerItems } from "@/content/site-content";

export function TickerBand() {
  const items = [...tickerItems, ...tickerItems];

  return (
    <section className="border-y border-white/10 bg-black/35 py-4 backdrop-blur-sm">
      <div className="ticker-track" aria-hidden="true">
        {items.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="ticker-item text-[11px] uppercase tracking-[0.38em] text-white/68 sm:text-xs"
          >
            <span className="text-[var(--color-accent)]">•</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
