import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Armchair, Building2, ClipboardCheck, HardHat, LandPlot, Maximize2, PencilRuler, Wrench } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { SERVICES } from "../data";

const ICONS = {
  build: Building2,
  design: PencilRuler,
  interior: Armchair,
  renovate: Wrench,
  extend: Maximize2,
  civil: HardHat,
  consult: ClipboardCheck,
  land: LandPlot,
};

const isTouch = () => typeof window !== "undefined" && window.matchMedia?.("(hover: none)").matches;

function ServiceCard({ service, i }) {
  const ref = useReveal();
  const Icon = ICONS[service.icon] ?? Building2;
  // Touch screens can't hover: light the card up while it's in the middle of the screen, and on tap.
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !isTouch() || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "-38% 0px -38% 0px" });
    io.observe(node);
    return () => io.disconnect();
  }, [ref]);

  return (
    <article
      ref={ref}
      data-active={active}
      onClick={() => isTouch() && setActive((a) => !a)}
      className={`reveal reveal-delay-${(i % 4) + 1} group relative overflow-hidden rounded-md border border-mist-2 bg-paper p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand hover:bg-brand hover:shadow-[0_28px_50px_-28px_rgba(36,63,153,0.65)] data-[active=true]:-translate-y-1.5 data-[active=true]:border-brand data-[active=true]:bg-brand data-[active=true]:shadow-[0_28px_50px_-28px_rgba(36,63,153,0.65)]`}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-md bg-mist text-brand transition-colors duration-500 group-hover:bg-accent group-hover:text-navy group-data-[active=true]:bg-accent group-data-[active=true]:text-navy">
        <Icon size={26} strokeWidth={1.7} />
      </div>
      <h3 className="mt-6 font-display text-[19px] font-semibold leading-snug text-ink transition-colors duration-500 group-hover:text-paper group-data-[active=true]:text-paper">
        {service.title}
      </h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-steel transition-colors duration-500 group-hover:text-paper/80 group-data-[active=true]:text-paper/80">
        {service.copy}
      </p>
      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100 group-data-[active=true]:scale-x-100" />
    </article>
  );
}

export default function Services() {
  const headingRef = useReveal();
  return (
    <section id="services" className="relative bg-mist py-20 sm:py-28">
      <div className="bp-grid-light pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={headingRef} className="reveal flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono-label mb-4 text-[11px] text-accent-deep">What We Do</p>
            <h2 className="font-display text-[32px] font-semibold leading-tight text-ink sm:text-[40px]">
              Everything your project needs, under one roof
            </h2>
          </div>
          <Link
            to={{ pathname: "/", hash: "#contact" }}
            className="group inline-flex w-fit items-center gap-2 font-mono-label text-[12px] font-semibold text-brand transition-colors hover:text-accent-deep"
          >
            Discuss your project
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
