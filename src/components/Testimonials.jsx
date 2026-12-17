import { useCallback, useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { TESTIMONIALS } from "../data";

const AUTOPLAY_MS = 5500;
const isMobile = () => typeof window !== "undefined" && window.matchMedia?.("(max-width: 639px)").matches;

function Quote({ item }) {
  return (
    <figure className="flex h-full flex-col justify-between border border-ink/10 bg-white/70 p-7">
      <div>
        <div className="flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, s) => (
            <Star key={s} size={15} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <blockquote className="mt-5 text-[15.5px] leading-relaxed text-ink/85">&ldquo;{item.quote}&rdquo;</blockquote>
      </div>
      <figcaption className="mt-7 border-t border-ink/10 pt-4">
        <p className="font-display text-[15px] font-semibold text-ink">{item.name}</p>
        <p className="font-mono-label mt-0.5 text-[10px] text-accent-deep">{item.role}</p>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const headingRef = useReveal();
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const goTo = useCallback((i) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }, []);

  const onScroll = () => {
    const el = trackRef.current;
    if (el && el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Mobile only: advance one review at a time, looping back to the first.
  useEffect(() => {
    if (paused || !inView || reduced || !isMobile()) return undefined;
    const t = setInterval(() => goTo((index + 1) % TESTIMONIALS.length), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, inView, reduced, index, goTo]);

  return (
    <section id="reviews" className="bg-mist-2 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={headingRef} className="reveal max-w-xl">
          <p className="font-mono-label mb-4 text-[11px] text-accent-deep">Client Reviews</p>
          <h2 className="font-display text-[32px] font-semibold leading-tight text-ink sm:text-[40px]">
            Why clients keep coming back
          </h2>
        </div>

        <div
          className="mt-12"
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setTimeout(() => setPaused(false), 6000)}
        >
          <div
            ref={trackRef}
            onScroll={onScroll}
            className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {TESTIMONIALS.map((item) => (
              <div key={item.name} className="w-full shrink-0 snap-center px-0.5 sm:w-auto sm:shrink sm:px-0">
                <Quote item={item} />
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 sm:hidden" role="tablist" aria-label="Reviews">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.name}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show review ${i + 1}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-accent" : "w-1.5 bg-brand/25"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
