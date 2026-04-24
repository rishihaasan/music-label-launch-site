import Link from "next/link";
import { SectionShell } from "@/components/home/section-shell";
import { tourDates } from "@/content/site-content";

export function TourSection() {
  return (
    <SectionShell
      id="tour"
      eyebrow="Tour / Events"
      title="Intimate rooms, festival spotlights, and invitation-only nights."
      description="The label calendar blends high-touch fan experiences with culture-first bookings across key cities."
    >
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_24px_70px_rgba(0,0,0,0.25)]">
        {tourDates.map((show, index) => (
          <div
            key={`${show.city}-${show.date}`}
            className="grid gap-4 border-b border-white/10 px-5 py-5 transition hover:bg-white/[0.04] last:border-b-0 md:grid-cols-[130px_1fr_auto] md:items-center md:px-8 md:py-6"
          >
            <div className="text-sm uppercase tracking-[0.28em] text-[var(--color-accent)]">
              {show.date}
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">{show.city}</p>
              <p className="mt-1 text-sm text-white/55">
                {show.venue} • {show.note}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] ${
                  index === 0
                    ? "bg-[var(--color-accent)] text-[var(--color-background)]"
                    : "border border-white/12 bg-white/5 text-white/70"
                }`}
              >
                {show.status}
              </span>
              <a
                href={show.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-white transition hover:text-[var(--color-accent)]"
              >
                Watch Live
              </a>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <Link
          href="/tours"
          className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.05] px-5 py-3 text-xs uppercase tracking-[0.28em] text-white transition hover:bg-white/10"
        >
          Open Tours Page
        </Link>
      </div>
    </SectionShell>
  );
}
