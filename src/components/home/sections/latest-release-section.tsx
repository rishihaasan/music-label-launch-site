import Link from "next/link";
import { MediaCard } from "@/components/home/media-card";
import { SectionShell } from "@/components/home/section-shell";
import { latestRelease } from "@/content/site-content";

export function LatestReleaseSection() {
  return (
    <SectionShell
      id="latest-release"
      eyebrow="Latest Release"
      title={latestRelease.title}
      description={latestRelease.description}
    >
      <div className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr] xl:gap-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 sm:p-5">
          <MediaCard
            title={latestRelease.title}
            subtitle={latestRelease.artist}
            imageSrc={latestRelease.imageSrc}
            imageAlt={latestRelease.imageAlt}
            accent={latestRelease.accent}
            variant="portrait"
            badge={latestRelease.badge}
          />
        </div>

        <div className="flex flex-col justify-between rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-6 sm:p-8 lg:p-10">
          <div>
            <div className="flex flex-wrap gap-3">
              {latestRelease.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/65"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-10 text-sm uppercase tracking-[0.35em] text-white/50">
              Tracklist Highlights
            </p>
            <div className="mt-5 space-y-4">
              {latestRelease.tracklist.map((track, index) => (
                <div
                  key={track}
                  className="flex items-center justify-between rounded-[1.4rem] border border-white/10 bg-black/20 px-5 py-4 transition hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-white/45">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base text-white">{track}</span>
                  </div>
                  <span className="text-xs uppercase tracking-[0.24em] text-[var(--color-accent)]">
                    Play On YouTube
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-white/55">Watch the release world</p>
              <p className="mt-2 text-xl font-semibold text-white">
                {latestRelease.meta}
              </p>
            </div>
            <a
              href={latestRelease.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-background)] transition hover:-translate-y-0.5 hover:bg-[var(--color-accent)]"
            >
              Watch On YouTube
            </a>
          </div>
          <div className="mt-4">
            <Link
              href="/releases"
              className="text-sm uppercase tracking-[0.24em] text-white/60 transition hover:text-[var(--color-accent)]"
            >
              Browse previous albums
            </Link>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
