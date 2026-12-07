
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Target,
  Lightbulb,
  Handshake,
  CheckCircle2,
  Users,
  FileCheck2,
  Building2,
} from "lucide-react";


const values = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Integrity first",
    description:
      "We believe effective compliance starts with trust, transparency and doing things the right way.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Practical thinking",
    description:
      "We focus on clear, useful solutions that make complex AML/CTF requirements easier to manage.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Partnership approach",
    description:
      "We work alongside businesses to understand their needs and support their compliance journey.",
  },
  {
    number: "04",
    icon: Target,
    title: "Purposeful outcomes",
    description:
      "Our focus is on helping businesses build stronger processes and a more confident compliance culture.",
  },
];

const capabilities = [
  "AML/CTF compliance guidance",
  "Risk assessment support",
  "Compliance framework development",
  "Ongoing compliance support",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#FDFDFD] text-[#0F172A]">

     
{/* HERO SECTION */}
<section className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 md:px-10 md:pb-28 md:pt-24 lg:pt-28">
  <div className="mx-auto max-w-7xl">

    {/* HERO TEXT */}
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
      <motion.div variants={fadeUp}>
        <span className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2563EB] sm:text-xs sm:tracking-[0.2em]">
          <span className="h-px w-6 bg-[#2563EB] sm:w-7" />
          About AML SoftServe
        </span>
      </motion.div>

      <motion.h1
        variants={fadeUp}
        className="mt-6 max-w-5xl text-[clamp(2.25rem,7vw,5.5rem)] font-semibold leading-[1.08] tracking-[-0.045em] sm:mt-7"
      >
        Making compliance
        <span className="block text-[#2563EB]">
          clearer. Simpler.
        </span>
        More manageable.
      </motion.h1>

      {/* DESCRIPTION AND LINK */}
      <motion.div
        variants={fadeUp}
        className="mt-7 flex flex-col gap-6 border-t border-slate-200 pt-6 sm:mt-9 md:flex-row md:items-end md:justify-between md:gap-10"
      >
        <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8 lg:text-lg">
          We help businesses navigate AML/CTF responsibilities with
          practical guidance, thoughtful solutions and a clear approach
          to compliance.
        </p>

        <Link
          href="/contact"
          className="group inline-flex w-fit shrink-0 items-center gap-3 text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#2563EB]"
        >
          <span>Let&apos;s talk about your needs</span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-300 transition-all group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white">
            <ArrowUpRight size={18} />
          </span>
        </Link>
      </motion.div>
    </motion.div>

    {/* HERO IMAGE */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="relative mt-10 sm:mt-14 md:mt-16"
    >
      <div className="relative h-[280px] overflow-hidden rounded-xl sm:h-[360px] sm:rounded-2xl md:h-[430px] lg:h-[520px]">

        {/* BACKGROUND IMAGE */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=85&w=2000&auto=format&fit=crop')",
          }}
        />

        {/* IMAGE OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/80 via-[#0F172A]/40 to-[#0F172A]/10" />

        {/* IMAGE CONTENT */}
        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8 md:p-12">
          <div className="max-w-[280px] sm:max-w-md md:max-w-xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-200 sm:text-xs">
              Our perspective
            </p>

            <p className="mt-3 text-xl font-medium leading-snug sm:text-2xl md:text-3xl lg:text-4xl">
              Compliance should support your business, not slow it down.
            </p>
          </div>
        </div>
      </div>

      {/* FLOATING CARD */}
      <div className="relative mx-4 -mt-5 flex items-center gap-3 rounded-xl bg-[#2563EB] p-4 text-white shadow-xl sm:absolute sm:-bottom-5 sm:right-6 sm:mx-0 sm:mt-0 sm:w-fit sm:p-5 md:right-10 lg:-bottom-6 lg:right-12 lg:p-6">
        <ShieldCheck size={26} strokeWidth={1.5} className="shrink-0" />
        <p className="text-sm font-semibold">
          Clarity in compliance
        </p>
      </div>
    </motion.div>

  </div>
</section>


      {/* INTRODUCTION SECTION */}
      <section className="bg-[#F1F5F9] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-20">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-5"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              Who we are
            </span>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              A better way to approach
              <span className="text-[#2563EB]"> compliance.</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-7"
          >
            <p className="text-lg leading-9 text-slate-700">
              AML and counter-terrorism financing obligations can feel
              complicated, especially when businesses are trying to balance
              compliance with their everyday operations.
            </p>

            <p className="mt-6 text-base leading-8 text-slate-600">
              At AML SoftServe, our approach is centred on making those
              responsibilities easier to understand and manage. We focus on
              practical guidance, clear processes and solutions that consider
              the way each business operates.
            </p>

            <p className="mt-6 text-base leading-8 text-slate-600">
              We believe compliance should be more than a box-ticking exercise.
              It should be part of a thoughtful business framework that
              supports accountability, awareness and long-term confidence.
            </p>

            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#2563EB] pb-2 text-sm font-semibold text-[#2563EB] transition-all hover:gap-5"
            >
              Explore our services
              <ArrowRight size={17} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* APPROACH SECTION */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Our approach
              </span>

              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Less confusion.
                <span className="block text-[#2563EB]">
                  More confidence.
                </span>
              </h2>

              <p className="mt-7 max-w-lg text-base leading-8 text-slate-600">
                Every business has different risks, responsibilities and
                priorities. That &apos;s why we believe compliance solutions should
                be practical, relevant and built around your business.
              </p>

              <div className="mt-9 space-y-5">
                {capabilities.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 border-b border-slate-200 pb-5"
                  >
                    <CheckCircle2
                      size={21}
                      className="shrink-0 text-[#2563EB]"
                    />
                    <span className="text-sm font-medium text-slate-700 md:text-base">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-2xl">
                <div
                  className="h-[420px] bg-cover bg-center md:h-[560px]"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=85&w=1200&auto=format&fit=crop')",
                  }}
                />
              </div>

              <div className="absolute -bottom-6 -left-3 max-w-[230px] rounded-xl bg-[#0F172A] p-6 text-white shadow-2xl md:-left-8">
                <Building2 size={27} className="text-blue-400" />
                <p className="mt-4 text-lg font-semibold">
                  Built around your business
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  A practical approach to your compliance needs.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="bg-[#0F172A] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-2xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              What guides us
            </span>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              The principles behind
              <span className="text-blue-400"> our work.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-400">
              Our values shape how we think, how we work and how we support
              businesses through their compliance responsibilities.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-[#0F172A] p-7 transition-colors duration-300 hover:bg-[#172B4D] md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-500">
                      / {value.number}
                    </span>
                    <Icon
                      size={25}
                      strokeWidth={1.5}
                      className="text-blue-400 transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="mt-12 text-xl font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {value.description}
                  </p>

                  <div className="mt-8 h-px w-10 bg-blue-500 transition-all duration-300 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW WE WORK SECTION */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">

            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Working together
              </span>

              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                A clear path
                <span className="block text-[#2563EB]">
                  forward.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-8 text-slate-600">
                Good compliance starts with understanding your business.
                We focus on a straightforward process that helps identify
                priorities and work towards practical outcomes.
              </p>
            </div>

            <div className="space-y-0 lg:col-span-7">
              {[
                {
                  number: "01",
                  title: "Understand",
                  description:
                    "We start by learning about your business, operations and compliance requirements.",
                  icon: Users,
                },
                {
                  number: "02",
                  title: "Assess",
                  description:
                    "We consider your current approach, identify key areas of focus and understand your priorities.",
                  icon: FileCheck2,
                },
                {
                  number: "03",
                  title: "Support",
                  description:
                    "We help you work towards practical processes and a clearer compliance framework.",
                  icon: Handshake,
                },
              ].map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: index * 0.15 }}
                    className="group flex gap-6 border-b border-slate-200 py-8 first:pt-0"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon size={21} />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold">
                          {step.title}
                        </h3>
                        <span className="text-sm font-medium text-slate-400">
                          {step.number}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-7 text-slate-600 md:text-base">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>




    </main>
  );
}
