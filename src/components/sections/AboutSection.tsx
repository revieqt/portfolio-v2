export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 -mt-[14svh] flex min-h-svh items-center bg-[#E5D3AF] py-24 sm:py-32"
      style={{ clipPath: "url(#about-concave-top)" }}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0"
        focusable="false"
      >
        <defs>
          <clipPath id="about-concave-top" clipPathUnits="objectBoundingBox">
            <path d="M 0 0.14 L 0.25 0.14 C 0.55 0.14, 0.65 0, 1 0 L 1 1 L 0 1 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            About me
          </p>
          <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
            Thoughtful work, built with purpose.
          </h2>
        </div>

        <div className="flex flex-col justify-center gap-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            I&apos;m a software developer who enjoys turning complex ideas into
            clear, useful digital experiences. I care about thoughtful design,
            clean implementation, and making the details work together.
          </p>
          <p>
            From the first idea to the final interaction, I look for practical
            ways to make each experience feel intuitive, polished, and human.
          </p>
        </div>
      </div>
    </section>
  );
}
