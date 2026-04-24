import { ReactNode } from "react";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  align?: "left" | "center";
};

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  align = "left",
}: SectionShellProps) {
  const headerClassName =
    align === "center"
      ? "mx-auto max-w-3xl text-center"
      : "max-w-2xl text-left";

  return (
    <section
      id={id}
      className="fade-up relative scroll-mt-28 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className={headerClassName}>
          {eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-accent)]">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-4 font-serif text-4xl leading-[0.95] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-5 text-base leading-8 text-[var(--color-copy-muted)] sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}
