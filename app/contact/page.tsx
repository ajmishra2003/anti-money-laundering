
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  Clock,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-[#FAF9F6] text-[#213555]">

      {/* HERO SECTION */}
      <section className="px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 md:px-10 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#C94A2E]"
            >
              <span className="h-px w-8 bg-[#C94A2E]" />
              Contact Us
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="mt-8 max-w-5xl text-[clamp(2.7rem,7vw,5.8rem)] font-semibold leading-[1.08] tracking-[-0.045em]"
            >
              Let &apos;s start a
              <span className="block text-[#C94A2E]">
                conversation.
              </span>
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col gap-6 border-t border-slate-200 pt-7 md:flex-row md:items-end md:justify-between"
            >
              <p className="max-w-2xl text-sm leading-8 text-slate-600 sm:text-base md:text-lg">
                Have questions about your AML/CTF compliance requirements?
                Get in touch with our team and let &apos;s discuss how we can
                support your business.
              </p>

              <Link
                href="/about"
                className="group inline-flex w-fit shrink-0 items-center gap-3 text-sm font-semibold transition-colors hover:text-[#C94A2E]"
              >
                Learn about us
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 transition-all group-hover:border-[#C94A2E] group-hover:bg-[#C94A2E] group-hover:text-white">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT MAIN SECTION */}
      <section className="bg-[#F1EDE7] px-5 py-16 sm:px-8 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-16">

          {/* LEFT CONTACT INFORMATION */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-5"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C94A2E]">
              Get in touch
            </span>

            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              We &apos;re here to help you move forward.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-slate-600 sm:text-base">
              Whether you &apos;re looking for guidance, have a question or want
              to explore our services, we&apos;d love to hear from you.
            </p>

            {/* Contact Details */}
            <div className="mt-10 space-y-4">

              <a
                href="mailto:info@amlsoftserve.com.au"
                className="group flex items-start gap-5 rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C94A2E]/40 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#C94A2E]/10 text-[#C94A2E]">
                  <Mail size={21} />
                </div>

                <div>
                  <p className="text-sm font-semibold">Email us</p>
                  <p className="mt-1 break-all text-sm text-slate-500">
                    info@amlsoftserve.com.au
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="ml-auto text-slate-400 transition-colors group-hover:text-[#C94A2E]"
                />
              </a>

              <a
                href="tel:+61000000000"
                className="group flex items-start gap-5 rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C94A2E]/40 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#C94A2E]/10 text-[#C94A2E]">
                  <Phone size={21} />
                </div>

                <div>
                  <p className="text-sm font-semibold">Call us</p>
                  <p className="mt-1 text-sm text-slate-500">
                    +61 000 000 000
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="ml-auto text-slate-400 transition-colors group-hover:text-[#C94A2E]"
                />
              </a>

              <div className="flex items-start gap-5 rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#C94A2E]/10 text-[#C94A2E]">
                  <Clock size={21} />
                </div>

                <div>
                  <p className="text-sm font-semibold">Business hours</p>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    Monday – Friday
                    <br />
                    Business hours (AEST)
                  </p>
                </div>
              </div>
            </div>

            {/* Small Note */}
            <div className="mt-8 flex items-start gap-3">
              <ShieldCheck
                size={21}
                className="mt-0.5 shrink-0 text-[#C94A2E]"
              />
              <p className="text-xs leading-6 text-slate-500">
                Your enquiry will be treated professionally and handled
                with care.
              </p>
            </div>
          </motion.div>

          {/* RIGHT CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 md:p-10">

              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C94A2E]">
                  Send an enquiry
                </span>

                <h2 className="mt-4 text-2xl font-semibold tracking-tight">
                  Tell us how we can help.
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Fill out the form below and we&apos;ll be in touch.
                </p>
              </div>

              {submitted ? (
                <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C94A2E]/10 text-[#C94A2E]">
                    <CheckCircle2 size={34} />
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold">
                    Thank you for your enquiry!
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-slate-500">
                    Your demo form has been submitted successfully.
                    This is a preview only; no information has been sent.
                  </p>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#C94A2E] hover:gap-3"
                  >
                    Submit another enquiry
                    <ArrowRight size={17} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* Name */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="mb-2 block text-sm font-semibold"
                      >
                        First name *
                      </label>

                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        placeholder="Enter your first name"
                        className="w-full rounded-lg border border-slate-200 bg-[#FAF9F6] px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-[#C94A2E] focus:bg-white focus:ring-4 focus:ring-[#C94A2E]/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lastName"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Last name *
                      </label>

                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        required
                        placeholder="Enter your last name"
                        className="w-full rounded-lg border border-slate-200 bg-[#FAF9F6] px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-[#C94A2E] focus:bg-white focus:ring-4 focus:ring-[#C94A2E]/10"
                      />
                    </div>
                  </div>

                  {/* Email and Phone */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Email address *
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-slate-200 bg-[#FAF9F6] px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-[#C94A2E] focus:bg-white focus:ring-4 focus:ring-[#C94A2E]/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Phone number
                      </label>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+61 000 000 000"
                        className="w-full rounded-lg border border-slate-200 bg-[#FAF9F6] px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-[#C94A2E] focus:bg-white focus:ring-4 focus:ring-[#C94A2E]/10"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label
                      htmlFor="company"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Company name
                    </label>

                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Your company name"
                      className="w-full rounded-lg border border-slate-200 bg-[#FAF9F6] px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-[#C94A2E] focus:bg-white focus:ring-4 focus:ring-[#C94A2E]/10"
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block text-sm font-semibold"
                    >
                      How can we help? *
                    </label>

                    <select
                      id="service"
                      name="service"
                      required
                      defaultValue=""
                      className="w-full rounded-lg border border-slate-200 bg-[#FAF9F6] px-4 py-3.5 text-sm text-slate-600 outline-none transition-all focus:border-[#C94A2E] focus:bg-white focus:ring-4 focus:ring-[#C94A2E]/10"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option value="aml-compliance">
                        AML/CTF Compliance
                      </option>
                      <option value="risk-assessment">
                        Risk Assessment
                      </option>
                      <option value="compliance-framework">
                        Compliance Framework
                      </option>
                      <option value="consultation">
                        General Consultation
                      </option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Your message *
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us a little about your requirements..."
                      className="w-full resize-none rounded-lg border border-slate-200 bg-[#FAF9F6] px-4 py-3.5 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-[#C94A2E] focus:bg-white focus:ring-4 focus:ring-[#C94A2E]/10"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#C94A2E] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#C94A2E]/20 transition-all duration-300 hover:-translate-y-1 hover:opacity-90 sm:w-fit"
                  >
                    Send enquiry
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                  <p className="text-xs leading-6 text-slate-400">
                    This is a demonstration form. It does not send or store
                    your information.
                  </p>

                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
