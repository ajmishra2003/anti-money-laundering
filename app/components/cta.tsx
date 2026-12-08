
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#213555]">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center md:bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=85&w=2000&auto=format&fit=crop')",
        }}
      />

      {/* BACKGROUND OVERLAYS */}
      <div className="absolute inset-0 -z-10 bg-[#213555]/85" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#213555]/95 via-[#213555]/80 to-[#C94A2E]/45" />

      {/* CTA CONTENT */}
      <div className="relative mx-auto max-w-7xl px-5 py-14 text-center sm:px-8 sm:py-16 md:px-10 md:py-20 lg:py-24">

        {/* LABEL */}
        <span className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E58B76] backdrop-blur-md sm:text-xs">
          <span className="h-2 w-2 rounded-full bg-[#C94A2E]" />
          Take the next step
        </span>

        {/* HEADING */}
        <h2 className="mx-auto max-w-5xl text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
          Compliance doesn&apos;t have to be complicated.
          <span className="mt-2 block text-[#E58B76]">
            Let&apos;s make it simpler.
          </span>
        </h2>

        {/* DESCRIPTION */}
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">
          Let&apos;s discuss your business and find a practical approach
          to managing your AML/CTF responsibilities with confidence.
        </p>

        {/* BUTTON */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 rounded-full bg-[#C94A2E] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#213555]/30 transition duration-300 hover:-translate-y-1 hover:bg-[#A83C25]"
          >
            Get in touch

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight size={18} />
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
