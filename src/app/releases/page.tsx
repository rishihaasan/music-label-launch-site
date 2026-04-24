import { Footer, MediaCard, TopNav } from "@/components/home";
import { latestRelease, releaseLibrary } from "@/content/site-content";

export default function ReleasesPage() {
  return (
    <main className="relative overflow-hidden">
      <TopNav />
      <section className="px-5 pb-10 pt-28 sm:px-8 lg:px-10 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.42em] text-[var(--color-accent)]">
            Releases
          </p>
          <h1 className="mt-5 max-w-5xl font-serif text-[clamp(3.6rem,8vw,6.8rem)] leading-[0.9] text-white">
            Live cuts, previous albums, and visual eras.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-copy-muted)]">
            No embedded players here. Every release opens directly to YouTube for the full watch-and-listen experience.
          </p>
          <a
            href={latestRelease.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center rounded-full bg-[var(--color-accent)] px-6 py-4 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-background)] transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Watch Latest Era
          </a>
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {releaseLibrary.map((release) => (
            <article
              key={release.title}
              className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-4"
            >
              <MediaCard
                title={release.title}
                subtitle={release.era}
                imageSrc={release.imageSrc}
                imageAlt={release.imageAlt}
                variant="portrait"
                badge="Open on YouTube"
              />
              <a
                href={release.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center rounded-full border border-white/12 bg-white/[0.05] px-5 py-3 text-xs uppercase tracking-[0.28em] text-white transition hover:bg-white/10"
              >
                Watch Release
              </a>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
