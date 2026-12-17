import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ClipboardList, HardHat, KeyRound, PencilRuler } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { PROCESS } from "../data";

const ICONS = { consult: ClipboardList, design: PencilRuler, build: HardHat, handover: KeyRound };

function Step({ step, index, active, onActive, isLast }) {
  const ref = useRef(null);
  const Icon = ICONS[step.icon];
  const reached = index <= active;
  const done = index < active;

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;
    // A step becomes "current" when it crosses the middle band of the viewport.
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && onActive(index),
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [index, onActive]);

  const reveal = useReveal();

  return (
    <li ref={ref} className="relative grid grid-cols-[56px_1fr] gap-5 sm:grid-cols-[64px_1fr] sm:gap-8">
      {/* node + connector */}
      <div className="relative flex flex-col items-center">
        <div
          className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 sm:h-16 sm:w-16 ${
            reached
              ? "border-accent bg-accent text-navy shadow-[0_0_0_8px_rgba(223,126,49,0.15)]"
              : "border-white/20 bg-navy-2 text-steel-light"
          }`}
        >
          {done ? <Check size={22} strokeWidth={2.4} /> : <Icon size={22} strokeWidth={1.8} />}
        </div>
        {!isLast && (
          <div className="relative -mb-1 mt-1 w-px flex-1 bg-white/15">
            <div
              className="absolute inset-x-0 top-0 w-px origin-top bg-accent transition-transform duration-700 ease-out"
              style={{ height: "100%", transform: `scaleY(${done ? 1 : 0})` }}
            />
          </div>
        )}
      </div>

      {/* card */}
      <div
        ref={reveal}
        className={`reveal relative mb-10 overflow-hidden rounded-md border p-6 transition-colors duration-500 sm:p-8 ${
          reached ? "border-accent/40 bg-navy-2" : "border-white/10 bg-navy-2/50"
        } ${isLast ? "mb-0" : ""}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[120px] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(169,180,222,0.18)] sm:text-[150px]"
        >
          {step.step}
        </span>
        <p className={`font-mono-label text-[10.5px] transition-colors ${reached ? "text-accent-light" : "text-steel-light"}`}>
          Stage {step.step}
        </p>
        <h3 className="mt-2 font-display text-[24px] font-semibold text-paper sm:text-[28px]">{step.title}</h3>
        <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-steel-light">{step.copy}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {step.points.map((p) => (
            <li key={p} className="font-mono-label rounded-full border border-white/15 px-3 py-1.5 text-[10px] text-paper/90">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Process() {
  const headingRef = useReveal();
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <div className="bp-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div ref={headingRef} className="reveal lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="font-mono-label mb-4 text-[11px] text-accent-light">How We Work</p>
            <h2 className="font-display text-[32px] font-semibold leading-tight text-paper sm:text-[44px]">
              Four stages, <span className="text-accent">no shortcuts</span>
            </h2>
            <p className="mt-5 max-w-sm text-[15.5px] leading-relaxed text-steel-light">
              One accountable team from the first site visit to the day you receive the keys — so
              nothing gets lost between design and construction.
            </p>

            <div className="mt-8 flex items-center gap-3" aria-hidden="true">
              {PROCESS.map((s, i) => (
                <span key={s.step} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-accent" : "bg-white/15"}`} />
              ))}
            </div>
            <p className="font-mono-label mt-3 text-[10.5px] text-steel-light">
              Stage {PROCESS[active].step} of {String(PROCESS.length).padStart(2, "0")} · {PROCESS[active].title}
            </p>

            <Link
              to={{ pathname: "/", hash: "#contact" }}
              className="group mt-9 inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 font-mono-label text-[12px] font-semibold text-navy transition-colors hover:bg-accent-light"
            >
              Start Your Project
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <ol className="lg:col-span-8">
          {PROCESS.map((step, i) => (
            <Step key={step.step} step={step} index={i} active={active} onActive={setActive} isLast={i === PROCESS.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
