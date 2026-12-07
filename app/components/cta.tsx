
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative isolate mx-4 mb-16 overflow-hidden rounded-3xl bg-[#0F172A] md:mx-8 md:mb-20">

      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-scroll bg-cover bg-center md:bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=85&w=2000&auto=format&fit=crop')",
        }}
      />

      {/* Background Overlays */}
      <div className="absolute inset-0 -z-10 bg-[#0F172A]/85" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0F172A]/90 via-[#0F172A]/75 to-[#2563EB]/40" />

      {/* CTA Content */}
      <div className="mx-auto max-w-6xl px-5 py-12 text-center sm:px-8 sm:py-14 md:px-10 md:py-16">

        {/* Label */}
        <span className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-blue-400" />
          Take the next step
        </span>

        {/* Heading */}
        <h2 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl md:whitespace-nowrap md:text-4xl lg:text-5xl">
          Compliance doesn &apos;t have to be complicated.
          <span className="mt-2 block text-blue-400">
            Let &apos;s make it simpler.
          </span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
          Let &apos;s discuss your business and find a practical approach
          to managing your AML/CTF responsibilities with confidence.
        </p>

        {/* Button */}
        <div className="mt-7 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-950/30 transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
          >
            Get in touch

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight size={18} />
            </span>
          </Link>
        </div>

        {/* Supporting Text */}
        <p className="mt-4 text-xs text-slate-300">
          Practical support. Clear guidance.
        </p>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-blue-700 via-blue-400 to-transparent" />

    </section>
  );
}
