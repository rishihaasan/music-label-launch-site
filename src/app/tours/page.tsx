import Image from "next/image";
import { Footer, TopNav } from "@/components/home";
import { heroGallery, tourDates } from "@/content/site-content";

export default function ToursPage() {
  return (
    <main className="relative overflow-hidden">
      <TopNav />
      <section className="relative min-h-[70vh] overflow-hidden px-5 pb-12 pt-28 sm:px-8 lg:px-10 lg:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_16%,rgba(214,174,105,0.24),transparent_22%),linear-gradient(180deg,rgba(0,0,0,0.08),transparent_22%)]" />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="fade-up max-w-2xl">
            <p className="text-xs uppercase tracking-[0.42em] text-[var(--color-accent)]">
              Tours
            </p>
            <h1 className="mt-5 font-serif text-[clamp(3.8rem,9vw,7rem)] leading-[0.86] text-white">
              Nights built for the front row.
            </h1>
            <p className="mt-5 text-lg leading-8 text-[var(--color-copy-muted)]">
              Explore upcoming stops, late-night showcases, and the live clips that extend each performance on YouTube.
            </p>
          </div>
          <div className="page-veil fade-up relative min-h-[360px] overflow-hidden rounded-[2.4rem] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
            <Image
              src={heroGallery[1].imageSrc}
              alt={heroGallery[1].imageAlt}
              fill
              unoptimized
              sizes="(min-width: 1280px) 50vw, 100vw"
              className="object-cover parallax-slow"
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-7xl space-y-5">
          {tourDates.map((show) => (
            <article
              key={`${show.city}-${show.date}`}
              className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.2)] md:grid-cols-[120px_1fr_auto] md:items-center"
            >
              <p className="text-sm uppercase tracking-[0.34em] text-[var(--color-accent)]">
                {show.date}
              </p>
              <div>
                <h2 className="text-3xl font-semibold text-white">{show.city}</h2>
                <p className="mt-2 text-base text-white/60">
                  {show.venue} • {show.note}
                </p>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <span className="rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/70">
                  {show.status}
                </span>
                <a
                  href={show.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full bg-[var(--color-accent)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-background)] transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  Watch On YouTube
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
