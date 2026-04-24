import { MediaCard } from "@/components/home/media-card";
import { SectionShell } from "@/components/home/section-shell";
import { featuredVideos } from "@/content/site-content";

export function FeaturedVideosSection() {
  return (
    <SectionShell
      id="featured-videos"
      eyebrow="Featured Videos"
      title="Visual worlds built to feel as replayable as the records."
      description="A tighter three-card presentation keeps the section balanced, minimal, and easier to scan."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {featuredVideos.map((video) => (
          <div
            key={video.title}
            className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-4"
          >
            <MediaCard
              title={video.title}
              subtitle={video.subtitle}
              imageSrc={video.imageSrc}
              imageAlt={video.imageAlt}
              accent={video.accent}
              badge={video.badge}
              variant="portrait"
            />
            <a
              href={video.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center justify-center rounded-full border border-white/12 bg-white/[0.05] px-5 py-3 text-xs uppercase tracking-[0.28em] text-white transition hover:bg-white/10"
            >
              Watch on YouTube
            </a>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
