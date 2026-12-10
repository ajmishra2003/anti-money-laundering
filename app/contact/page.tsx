
"use client";

import { useState, useEffect, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Clock3,
  ShieldCheck,
  CheckCircle2,
  X,
} from "lucide-react";

const services = [
  "Customer Due Diligence",
  "Screening & Verification",
  "Risk Assessment",
  "AML/CTF Programs",
  "Reporting & Record Keeping",
  "Managed Compliance Support",
  "Other Enquiry",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const closePopup = () => {
    setSubmitted(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    const form = e.currentTarget;

    setLoading(true);

    try {
      // Demo submission. Connect your API/email service here.
      await new Promise((resolve) => setTimeout(resolve, 600));

      form.reset();
      setSubmitted(true);
    } catch (error) {
      console.error("Form submission failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#213555]">

      {/* HERO */}
      <section className="px-5 pb-9 pt-14 sm:px-8 lg:px-12 lg:pt-16">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#C94A2E]" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C94A2E]">
                Contact Us
              </span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[56px]">
              Let's make compliance
              <span className="text-[#C94A2E]"> simpler.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#475569] sm:text-lg">
              Have a question or need support with your compliance
              requirements? Our team is ready to help you find the
              right solution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="px-5 pb-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl border border-[#E7E3DC] bg-white lg:grid-cols-[1.5fr_0.85fr]">

          {/* CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-5 sm:p-7 lg:p-8"
          >
            <div className="mb-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C94A2E]">
                Send an enquiry
              </p>

              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                How can we help?
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Complete the form below and we'll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">

              {/* NAME */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    First name <span className="text-[#C94A2E]">*</span>
                  </label>

                  <input
                    required
                    name="firstName"
                    type="text"
                    placeholder="Your first name"
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] px-4 py-2.5 text-sm outline-none transition focus:border-[#C94A2E] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Last name <span className="text-[#C94A2E]">*</span>
                  </label>

                  <input
                    required
                    name="lastName"
                    type="text"
                    placeholder="Your last name"
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] px-4 py-2.5 text-sm outline-none transition focus:border-[#C94A2E] focus:bg-white"
                  />
                </div>
              </div>

              {/* EMAIL AND PHONE */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Email address <span className="text-[#C94A2E]">*</span>
                  </label>

                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="name@company.com"
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] px-4 py-2.5 text-sm outline-none transition focus:border-[#C94A2E] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Phone number
                  </label>

                  <input
                    name="phone"
                    type="tel"
                    placeholder="+61"
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] px-4 py-2.5 text-sm outline-none transition focus:border-[#C94A2E] focus:bg-white"
                  />
                </div>
              </div>

              {/* COMPANY */}
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Company name
                </label>

                <input
                  name="company"
                  type="text"
                  placeholder="Your company"
                  className="w-full rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] px-4 py-2.5 text-sm outline-none transition focus:border-[#C94A2E] focus:bg-white"
                />
              </div>

              {/* SERVICE */}
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Service you're interested in{" "}
                  <span className="text-[#C94A2E]">*</span>
                </label>

                <select
                  required
                  name="service"
                  defaultValue=""
                  className="w-full rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#475569] outline-none transition focus:border-[#C94A2E] focus:bg-white"
                >
                  <option value="" disabled>
                    Select a service
                  </option>

                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* MESSAGE */}
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Your message <span className="text-[#C94A2E]">*</span>
                </label>

                <textarea
                  required
                  name="message"
                  rows={3}
                  placeholder="Tell us a little about your requirements..."
                  className="w-full resize-none rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] px-4 py-2.5 text-sm outline-none transition focus:border-[#C94A2E] focus:bg-white"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#C94A2E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#A83C25] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {loading ? "Submitting..." : "Send Message"}

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </div>

              <p className="text-xs leading-5 text-[#94A3B8]">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </motion.div>

          {/* CONTACT INFORMATION */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden bg-[#213555] p-7 text-white sm:p-9 lg:p-10"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />

            <div className="relative z-10">
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#F2A18E]">
                <ShieldCheck size={25} />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2A18E]">
                Get in touch
              </p>

              <h2 className="mt-3 text-3xl font-semibold leading-tight">
                Let's start a conversation.
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/65">
                Whether you're exploring our services or need help with an
                existing compliance challenge, we'd love to hear from you.
              </p>

              <div className="my-8 h-px bg-white/15" />

              <div className="space-y-6">

                {/* EMAIL */}
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F2A18E]">
                    <Mail size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-white/50">Email us</p>

                    <a
                      href="mailto:info@amlsoftserve.com.au"
                      className="mt-1 inline-block text-sm font-medium transition hover:text-[#F2A18E]"
                    >
                      info@amlsoftserve.com.au
                    </a>
                  </div>
                </div>

                {/* BUSINESS HOURS */}
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F2A18E]">
                    <Clock3 size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-white/50">Business hours</p>

                    <p className="mt-1 text-sm font-medium">
                      Monday – Friday
                    </p>

                    <p className="mt-1 text-xs leading-5 text-white/55">
                      Get in touch and we'll respond as soon as possible.
                    </p>
                  </div>
                </div>

                {/* COMMITMENT */}
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F2A18E]">
                    <ShieldCheck size={18} />
                  </div>

                  <div>
                    <p className="text-xs text-white/50">Our commitment</p>

                    <p className="mt-1 text-sm font-medium">
                      Practical compliance support
                    </p>

                    <p className="mt-1 text-xs leading-5 text-white/55">
                      Clear guidance. Reliable support. Smarter processes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-9 border-t border-white/15 pt-6">
                <p className="text-sm text-white/60">
                  Explore our services
                </p>

                <Link
                  href="/services"
                  className="group mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#F2A18E] transition hover:text-white"
                >
                  View all services

                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* THANK YOU POPUP - OUTSIDE THE FORM */}
      {mounted &&
        submitted &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#17243B]/65 px-5 backdrop-blur-sm"
            onClick={closePopup}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="thank-you-title"
              className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl sm:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* CLOSE BUTTON */}
              <button
                type="button"
                onClick={closePopup}
                aria-label="Close popup"
                className="absolute right-5 top-5 rounded-full p-2 text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#213555]"
              >
                <X size={19} />
              </button>

              {/* GREEN SUCCESS ICON */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle2 size={34} />
              </div>

              <h3
                id="thank-you-title"
                className="mt-6 text-2xl font-semibold text-[#213555]"
              >
                Thank you!
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#64748B]">
                Your enquiry has been submitted successfully. We appreciate
                you reaching out and look forward to connecting with you.
              </p>

              {/* BACK TO WEBSITE BUTTON */}
              <button
                type="button"
                onClick={closePopup}
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-[#C94A2E] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#A83C25]"
              >
                Back to website
                <ArrowRight size={16} />
              </button>
            </div>
          </div>,
          document.body
        )}
    </main>
  );
}
