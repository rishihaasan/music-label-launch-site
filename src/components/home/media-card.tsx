import Image from "next/image";

type MediaCardProps = {
  title: string;
  subtitle: string;
  imageSrc?: string;
  imageAlt?: string;
  accent?: string;
  variant?: "square" | "landscape" | "portrait";
  badge?: string;
};

const variantMap = {
  square: "aspect-square",
  landscape: "aspect-[16/10]",
  portrait: "aspect-[4/5]",
};

export function MediaCard({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  accent = "#C7A76A",
  variant = "landscape",
  badge,
}: MediaCardProps) {
  const svg = `
    <svg width="1200" height="900" viewBox="0 0 1200 900" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="900" rx="48" fill="#0B0A0D"/>
      <circle cx="940" cy="180" r="220" fill="${accent}" fill-opacity="0.42"/>
      <circle cx="320" cy="720" r="280" fill="#F4D8A8" fill-opacity="0.18"/>
      <path d="M196 193C376 98 634 111 805 255C947 375 1005 562 969 723" stroke="white" stroke-opacity="0.15" stroke-width="2"/>
      <path d="M252 666C366 470 573 350 809 350" stroke="white" stroke-opacity="0.2" stroke-width="2"/>
      <rect x="122" y="122" width="956" height="656" rx="28" stroke="white" stroke-opacity="0.12"/>
      <circle cx="600" cy="450" r="88" fill="white" fill-opacity="0.08"/>
      <path d="M645 450L562 498L562 402L645 450Z" fill="white"/>
    </svg>
  `;

  const fallbackSrc = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

  return (
    <article className="group fade-up">
      <div
        className={`relative overflow-hidden rounded-[2rem] border border-white/10 bg-[var(--color-surface)] shadow-[0_28px_70px_rgba(0,0,0,0.32)] transition duration-500 group-hover:-translate-y-1 ${variantMap[variant]}`}
      >
        <Image
          src={imageSrc ?? fallbackSrc}
          alt={imageAlt ?? title}
          fill
          unoptimized
          sizes="(min-width: 1280px) 32vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover object-center scale-[1.08] transition duration-700 group-hover:scale-[1.1]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,10,0.02),rgba(8,8,10,0.82))]" />
        <div className="absolute inset-x-8 top-6 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
        {badge ? (
          <span className="hero-caption-slow absolute left-5 top-5 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 backdrop-blur-sm">
            {badge}
          </span>
        ) : null}
        <div className="hero-caption-fast absolute inset-x-0 bottom-0 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">
            {subtitle}
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white sm:text-[1.9rem]">
            {title}
          </h3>
        </div>
      </div>
    </article>
  );
}
