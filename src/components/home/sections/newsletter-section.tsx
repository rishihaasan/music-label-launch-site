export function NewsletterSection() {
  return (
    <section
      id="newsletter"
      className="fade-up scroll-mt-28 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[2.4rem] border border-white/10 bg-[linear-gradient(135deg,rgba(214,174,105,0.22),rgba(255,255,255,0.05)_35%,rgba(255,255,255,0.02))] p-8 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-accent)]">
                Newsletter
              </p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
                Get early access to drops, ticket windows, and private sessions.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-[var(--color-copy-muted)] sm:text-lg">
                One elegant email stream for superfans, creative partners, and
                first-in-line listeners. No filler, just high-value moments.
              </p>
            </div>

            <form className="rounded-[2rem] border border-white/12 bg-black/20 p-5 backdrop-blur-md sm:p-6">
              <label
                htmlFor="email"
                className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55"
              >
                Email Address
              </label>
              <div className="mt-4 flex flex-col gap-4 sm:flex-row">
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="min-h-14 flex-1 rounded-full border border-white/12 bg-white/[0.07] px-6 text-base text-white outline-none placeholder:text-white/35 focus:border-[var(--color-accent)]"
                />
                <button
                  type="submit"
                  className="min-h-14 rounded-full bg-white px-7 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-background)] transition hover:-translate-y-0.5 hover:bg-[var(--color-accent)]"
                >
                  Subscribe
                </button>
              </div>
              <p className="mt-4 text-sm text-white/45">
                By signing up, you’ll receive release updates, event notices, and
                capsule merch access.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
