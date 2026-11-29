"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function HeroSection() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [isRevealing, setIsRevealing] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const updateCursor = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = portraitRef.current?.getBoundingClientRect();

    if (!bounds) return;

    setCursor({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });
  };

  return (
    <section className="hero-section sticky top-0 z-0 flex min-h-svh items-center overflow-hidden bg-[#F5EFE1]">
      {/* <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
      </div> */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-56 bg-gradient-to-t from-[#F5EFE1] via-[#F5EFE1]/70 to-transparent"
      />
      <div className="hero-section-content mx-auto grid min-h-svh w-full max-w-7xl items-center px-5 py-16 sm:px-8">
        <motion.div
          className="hero-section-copy relative z-30"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Software Developer
          </p>
          <h1 className="hero-section-title max-w-3xl text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-7xl">
            Designing ideas.
            <span className="mt-2 block text-muted-foreground">
              Building experiences.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I create thoughtful digital products with clean code, intentional
            design, and a focus on the people using them.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              View projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-muted"
            >
              About me
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          ref={portraitRef}
          className="hero-section-portrait relative z-10 mx-auto h-[55svh] w-full cursor-crosshair select-none"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 56 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          onPointerEnter={() => setIsRevealing(true)}
          onPointerMove={updateCursor}
          onPointerLeave={() => setIsRevealing(false)}
        >
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/images/bust1.png"
              alt="Portrait"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-contain object-bottom"
            />

            <div
              className="absolute inset-0 transition-opacity duration-200"
              style={{
                opacity: isRevealing ? 1 : 0,
                clipPath: `circle(120px at ${cursor.x}px ${cursor.y}px)`,
              }}
            >
              <Image
                src="/images/bust2.png"
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {isRevealing && (
            <div
              className="pointer-events-none absolute z-20 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary bg-primary/10 backdrop-blur-sm"
              style={{ left: cursor.x, top: cursor.y }}
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}
