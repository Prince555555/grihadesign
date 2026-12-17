import { useState } from "react";
import { ExternalLink, Mail, MapPin, Navigation, Phone, Send } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { CONTACT } from "../data";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const SERVICE_OPTIONS = [
  "Construction & Supervision",
  "Estimation & Valuation",
  "Analysis & Design",
  "Municipal Works",
  "Renovation",
  "Surveying & Planning",
  "Technical Consultation",
];

const field =
  "w-full border border-white/15 bg-transparent px-4 py-3 text-[14px] text-paper placeholder:text-steel outline-none focus:border-accent";
const label = "font-mono-label mb-2 block text-[10px] text-steel-light";

export default function Contact() {
  const headingRef = useReveal();
  const formRef = useReveal();
  // idle | sending | success | mailto | error
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    if (d.botcheck) return setStatus("success"); // spam trap filled → silently drop

    const subject = `New website enquiry — ${d.service} — ${d.name}`;
    if (!WEB3FORMS_KEY) {
      // No form key configured yet: hand the message to the visitor's email app instead of losing it.
      const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nService: ${d.service}\n\n${d.message || ""}`;
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return setStatus("mailto");
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, from_name: "Griha Website", replyto: d.email, ...d }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || "Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const done = status === "success" || status === "mailto";

  return (
    <section id="contact" className="bg-navy py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={headingRef} className="reveal max-w-xl">
          <p className="font-mono-label mb-4 text-[11px] text-accent-light">Get In Touch</p>
          <h2 className="font-display text-[32px] font-semibold leading-tight text-paper sm:text-[40px]">
            Let's build your dream together
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-steel-light">
            Tell us about your site and your plans — an engineer will get back to you within one
            working day.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="flex flex-col gap-7 lg:col-span-2">
            <a href={`tel:${CONTACT.phone1.replace(/[^0-9+]/g, "")}`} className="group flex items-start gap-4">
              <Phone size={18} className="mt-0.5 text-accent" />
              <div>
                <p className="font-mono-label text-[10px] text-steel-light">Phone</p>
                <p className="mt-1 text-[15px] text-paper transition-colors group-hover:text-accent-light">
                  {CONTACT.phone1} &nbsp;|&nbsp; {CONTACT.phone2}
                </p>
              </div>
            </a>
            <a href={`mailto:${CONTACT.email}`} className="group flex items-start gap-4">
              <Mail size={18} className="mt-0.5 text-accent" />
              <div>
                <p className="font-mono-label text-[10px] text-steel-light">Email</p>
                <p className="mt-1 break-all text-[15px] text-paper transition-colors group-hover:text-accent-light">{CONTACT.email}</p>
              </div>
            </a>
            <a href={CONTACT.mapUrl} target="_blank" rel="noreferrer" className="group flex items-start gap-4">
              <MapPin size={18} className="mt-0.5 text-accent" />
              <div>
                <p className="font-mono-label text-[10px] text-steel-light">Office</p>
                <p className="mt-1 text-[15px] text-paper transition-colors group-hover:text-accent-light">{CONTACT.address}</p>
              </div>
            </a>

            <div className="mt-2">
              <div className="relative h-64 overflow-hidden border border-white/15 bg-navy-2 sm:h-72">
                <p className="font-mono-label absolute inset-0 flex items-center justify-center text-[10px] text-steel-light">
                  Loading map…
                </p>
                <iframe
                  title="Griha Design & Construction — office location on Google Maps"
                  src={CONTACT.embedUrl}
                  className="relative h-full w-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={CONTACT.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 font-mono-label text-[11px] font-semibold text-navy transition-colors hover:bg-accent-light"
                >
                  <Navigation size={14} /> Get Directions
                </a>
                <a
                  href={CONTACT.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-5 py-3 font-mono-label text-[11px] text-paper transition-colors hover:border-accent hover:text-accent-light"
                >
                  <ExternalLink size={14} /> Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          <div ref={formRef} className="reveal lg:col-span-3">
            {done ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center border border-white/10 bg-navy-2 p-10 text-center">
                <p className="font-display text-[22px] font-semibold text-paper">
                  {status === "mailto" ? "Almost there" : "Message sent"}
                </p>
                <p className="mt-3 max-w-sm text-[14px] text-steel-light">
                  {status === "mailto"
                    ? "Your email app has opened with your enquiry filled in — press send to complete it."
                    : "Thanks for reaching out — our team will contact you within one working day."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <div className="sm:col-span-1">
                  <label className={label}>Your Name</label>
                  <input required type="text" name="name" autoComplete="name" className={field} placeholder="Ram Shrestha" />
                </div>
                <div className="sm:col-span-1">
                  <label className={label}>Phone Number</label>
                  <input required type="tel" name="phone" autoComplete="tel" className={field} placeholder="98XXXXXXXX" />
                </div>
                <div className="sm:col-span-2">
                  <label className={label}>Email Address</label>
                  <input required type="email" name="email" autoComplete="email" className={field} placeholder="you@email.com" />
                </div>
                <div className="sm:col-span-2">
                  <label className={label}>Service Needed</label>
                  <select required name="service" defaultValue="" className={`${field} [&>option]:bg-navy`}>
                    <option value="" disabled>
                      Select a service
                    </option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className={label}>Project Details</label>
                  <textarea name="message" rows={4} className={`${field} resize-none`} placeholder="Tell us about your site, timeline and budget..." />
                </div>
                <div className="sm:col-span-2">
                  {status === "error" && (
                    <p role="alert" className="mb-4 border border-accent/60 bg-accent/10 px-4 py-3 text-[13.5px] text-paper">
                      Sorry — we couldn't send that. Please call us on {CONTACT.phone1} / {CONTACT.phone2} or email {CONTACT.email}.
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 font-mono-label text-[12px] font-semibold text-navy transition-colors hover:bg-accent-light disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === "sending" ? "Sending…" : "Submit Enquiry"}
                    <Send size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
