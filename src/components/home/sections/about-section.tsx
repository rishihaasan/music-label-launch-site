import { aboutPillars } from "@/content/site-content";
import { SectionShell } from "@/components/home/section-shell";

export function AboutSection() {
  return (
    <SectionShell
      id="about"
      eyebrow="About"
      title="A label designed around artistry, world-building, and longevity."
      description="Velvet Echo develops campaigns with the discipline of a fashion house and the emotional payoff of a late-night headline set."
    >
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 sm:p-10">
          <p className="max-w-2xl text-lg leading-9 text-white/78">
            We champion artists with magnetic point of view, helping them shape
            songs, visuals, live moments, and objects into one recognizable
            signature. The result is a brand ecosystem that feels premium, human,
            and unmistakably current.
          </p>
        </div>
        <div className="grid gap-4">
          {aboutPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/[0.07]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--color-accent)]">
                {pillar.kicker}
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-copy-muted)]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
