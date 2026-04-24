import Link from "next/link";
import { MediaCard } from "@/components/home/media-card";
import { SectionShell } from "@/components/home/section-shell";
import { merchItems } from "@/content/site-content";

export function MerchSection() {
  return (
    <SectionShell
      id="merch"
      eyebrow="Merch Preview"
      title="Limited drops designed like collectible capsules."
      description="Editorial materials, luxe fabric choices, and tactile packaging extend each release beyond streaming."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {merchItems.map((item) => (
          <div
            key={item.title}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-4"
          >
            <MediaCard
              title={item.title}
              subtitle={item.subtitle}
              imageSrc={item.imageSrc}
              imageAlt={item.imageAlt}
              accent={item.accent}
              variant="square"
              badge={item.badge}
            />
            <div className="px-2 pb-2 pt-5">
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.24em] text-white/50">
                  {item.category}
                </p>
                <p className="text-base font-semibold text-white">{item.price}</p>
              </div>
              <p className="mt-3 text-sm leading-7 text-[var(--color-copy-muted)]">
                {item.description}
              </p>
              <a
                href={item.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center rounded-full border border-white/12 bg-white/[0.05] px-4 py-3 text-xs uppercase tracking-[0.26em] text-white transition hover:bg-white/10"
              >
                Watch Drop Film
              </a>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <Link
          href="/merch"
          className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.05] px-5 py-3 text-xs uppercase tracking-[0.28em] text-white transition hover:bg-white/10"
        >
          Open Merch Page
        </Link>
      </div>
    </SectionShell>
  );
}
