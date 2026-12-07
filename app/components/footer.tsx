
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#0F172A] text-white">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* CTA Section */}
        <div className="border-b border-white/10 py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">

            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                Let's work together
              </span>

              <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Make compliance
                <span className="text-blue-400"> simpler.</span>
                <br />
                Make confidence stronger.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
                Take the next step towards smarter AML/CTF compliance.
                Let's discuss how AML SoftServe can support your business.
              </p>
            </div>

            <div className="lg:justify-self-end">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-4 rounded-full bg-[#2563EB] px-7 py-5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                Talk to our team
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition group-hover:translate-x-1">
                  <ArrowUpRight size={19} />
                </span>
              </Link>

              <p className="mt-5 text-sm text-slate-500">
                Practical support. Clear guidance. Better compliance.
              </p>
            </div>

          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                <ShieldCheck size={27} />
              </div>

              <div>
                <span className="block text-2xl font-bold tracking-tight">
                  AML<span className="text-blue-400">SoftServe</span>
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                  Compliance made practical
                </span>
              </div>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-7 text-slate-400">
              Helping businesses navigate AML/CTF compliance with practical
              solutions, expert guidance and technology-driven support.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-blue-400 hover:bg-blue-500 hover:text-white"
              >
                <Linkedin size={17} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.15em] text-white">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <Link href="/" className="transition hover:text-blue-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-blue-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-blue-400">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-blue-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.15em] text-white">
              Services
            </h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <Link href="/services" className="transition hover:text-blue-400">
                  AML/CTF Compliance
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-blue-400">
                  Risk Assessment
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-blue-400">
                  Compliance Support
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-blue-400">
                  Training & Guidance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.15em] text-white">
              Get in touch
            </h3>

            <ul className="space-y-5 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Mail size={17} className="mt-0.5 shrink-0 text-blue-400" />
                <a
                  href="mailto:info@amlsoftserve.com.au"
                  className="transition hover:text-blue-400"
                >
                  info@amlsoftserve.com.au
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-blue-400" />
                <a
                  href="tel:+61000000000"
                  className="transition hover:text-blue-400"
                >
                  Contact our team
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-blue-400" />
                <span>Australia</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {currentYear} AML SoftServe. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition hover:text-white"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-medium text-blue-400 transition hover:text-blue-300"
            >
              Get in touch
              <ArrowRight size={15} />
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}
