import { Footer, MediaCard, TopNav } from "@/components/home";
import { merchItems } from "@/content/site-content";

export default function MerchPage() {
  return (
    <main className="relative overflow-hidden">
      <TopNav />
      <section className="px-5 pb-10 pt-28 sm:px-8 lg:px-10 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.42em] text-[var(--color-accent)]">
            Merch
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-[clamp(3.6rem,8vw,6.5rem)] leading-[0.9] text-white">
            Collectible capsules with campaign-level presentation.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-copy-muted)]">
            Each piece is paired with a visual story and an outbound YouTube drop film instead of on-site streaming.
          </p>
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
          {merchItems.map((item) => (
            <article
              key={item.title}
              className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-4"
            >
              <MediaCard
                title={item.title}
                subtitle={item.subtitle}
                imageSrc={item.imageSrc}
                imageAlt={item.imageAlt}
                accent={item.accent}
                variant="portrait"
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
                  className="mt-5 inline-flex items-center rounded-full border border-white/12 bg-white/[0.05] px-5 py-3 text-xs uppercase tracking-[0.28em] text-white transition hover:bg-white/10"
                >
                  Watch Drop Film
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
