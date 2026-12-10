
"use client";

import Link from "next/link";
import cta from "../components/cta";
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
import CTA from "../components/cta";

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
    <main className="overflow-hidden bg-background text-secondary">

      {/* ABOUT HERO SECTION */}
      <section className="relative overflow-hidden bg-background px-5 py-16 sm:px-8 sm:py-20 md:px-10 lg:py-24">

        {/* BACKGROUND DECORATION */}
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">

            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >

              {/* BADGE */}
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary sm:text-xs">
                  About AML SoftServe
                </span>
              </div>

              {/* HEADING */}
              <h1 className="max-w-2xl text-[clamp(2.7rem,5.2vw,4.7rem)] font-semibold leading-[1.08] tracking-[-0.055em] text-secondary">
                Making compliance
                <span className="block text-primary">
                  clearer and simpler.
                </span>
              </h1>

              {/* DESCRIPTION */}
              <p className="mt-7 max-w-xl text-sm leading-7 text-text sm:text-base sm:leading-8">
                We help businesses navigate AML/CTF responsibilities
                with practical guidance, thoughtful solutions and
                a clear approach to compliance. Our focus is on making
                compliance easier to understand and manage.
              </p>

              {/* BUTTONS */}
              <div className="mt-8 flex flex-wrap items-center gap-4">

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-hover"
                >
                  Talk to our team
                  <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>

                <Link
                  href="/services"
                  className="group inline-flex items-center gap-3 rounded-full border border-secondary/20 bg-white px-7 py-4 text-sm font-semibold text-secondary transition-all duration-300 hover:border-primary hover:text-primary"
                >
                  Explore services
                  <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>

              </div>

              {/* BENEFITS */}
              <div className="mt-10 border-t border-secondary/15 pt-7">
                <div className="flex flex-wrap gap-x-6 gap-y-4">
                  {[
                    "Practical guidance",
                    "Smarter workflows",
                    "Ongoing support",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-primary"
                      />
                      <span className="text-xs font-medium text-text sm:text-sm">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>

            {/* RIGHT IMAGE SECTION */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative mx-auto w-full max-w-[600px] lg:ml-auto"
            >

              <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-primary/30 sm:-right-8 sm:-top-8 sm:h-40 sm:w-40" />

              <div className="relative">

                {/* MAIN IMAGE */}
                <div className="relative aspect-[1.08/1] overflow-hidden rounded-[24px] border border-secondary/10 bg-light shadow-2xl shadow-secondary/10 sm:rounded-[30px]">

                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: "url('/images/about/hero.jpg')",
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#213555]/90 via-[#213555]/10 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E9B3A5] sm:text-xs">
                      Our approach
                    </p>

                    <h2 className="mt-3 max-w-sm text-xl font-semibold leading-snug sm:text-2xl md:text-3xl">
                      Compliance that works with your business.
                    </h2>
                  </div>
                </div>

                {/* BOTTOM FLOATING CARD */}
                <motion.div
                  animate={{ y: [0, 7, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -bottom-6 right-2 z-10 flex items-center gap-3 rounded-2xl border border-secondary/10 bg-white p-4 shadow-xl shadow-secondary/10 sm:-right-7 sm:p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <CheckCircle2 size={22} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-secondary">
                      Practical support
                    </p>
                    <p className="mt-1 text-[10px] text-text">
                      Clear and organised processes
                    </p>
                  </div>
                </motion.div>

              </div>

              <div className="absolute -bottom-12 -left-7 -z-10 h-28 w-28 rounded-full border border-secondary/20" />

            </motion.div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="bg-light px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-20">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-5"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Who we are
            </span>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-secondary md:text-5xl">
              A better way to approach
              <span className="text-primary"> compliance.</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-7"
          >
            <p className="text-lg leading-9 text-secondary/90">
              AML and counter-terrorism financing obligations can feel
              complicated, especially when businesses are trying to balance
              compliance with their everyday operations.
            </p>

            <p className="mt-6 text-base leading-8 text-text">
              At AML SoftServe, our approach is centred on making those
              responsibilities easier to understand and manage. We focus on
              practical guidance, clear processes and solutions that consider
              the way each business operates.
            </p>

            <p className="mt-6 text-base leading-8 text-text">
              We believe compliance should be more than a box-ticking exercise.
              It should be part of a thoughtful business framework that
              supports accountability, awareness and long-term confidence.
            </p>

            <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-3 bg-pri border-primary pb-2 text-sm font-semibold text-primary transition-all hover:gap-5"
            >
              Explore our services
              <ArrowRight size={17} />
            </Link>
          </motion.div>

        </div>
      </section>

      {/* APPROACH SECTION */}
      <section className="bg-background px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Our approach
              </span>

              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-secondary md:text-5xl">
                Less confusion.
                <span className="block text-primary">
                  More confidence.
                </span>
              </h2>

              <p className="mt-7 max-w-lg text-base leading-8 text-text">
                Every business has different risks, responsibilities and
                priorities. That&apos;s why we believe compliance solutions should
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
                    className="flex items-center gap-4 border-b border-secondary/10 pb-5"
                  >
                    <CheckCircle2 size={21} className="shrink-0 text-primary" />
                    <span className="text-sm font-medium text-secondary/80 md:text-base">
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
                    backgroundImage: "url('/images/about/apporach.jpg')",
                  }}
                />
              </div>

              <div className="absolute -bottom-6 -left-3 max-w-[230px] rounded-xl bg-secondary p-6 text-white shadow-2xl md:-left-8">
                <Building2 size={27} className="text-[#E78A73]" />
                <p className="mt-4 text-lg font-semibold">
                  Built around your business
                </p>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  A practical approach to your compliance needs.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="bg-secondary px-6 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-2xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E78A73]">
              What guides us
            </span>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              The principles behind
              <span className="text-[#E78A73]"> our work.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-white/65">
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
                  className="group bg-secondary p-7 transition-colors duration-300 hover:bg-[#2D4363] md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white/40">
                      / {value.number}
                    </span>
                    <Icon
                      size={25}
                      strokeWidth={1.5}
                      className="text-[#E78A73] transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="mt-12 text-xl font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/65">
                    {value.description}
                  </p>

                  <div className="mt-8 h-px w-10 bg-primary transition-all duration-300 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* HOW WE WORK SECTION */}
      <section className="bg-background px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">

            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Working together
              </span>

              <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-secondary md:text-5xl">
                A clear path
                <span className="block text-primary">
                  forward.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-8 text-text">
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
                    className="group flex gap-6 border-b border-secondary/10 py-8 first:pt-0"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon size={21} />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold text-secondary">
                          {step.title}
                        </h3>
                        <span className="text-sm font-medium text-text/60">
                          {step.number}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-7 text-text md:text-base">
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
    <CTA />
    </main>
  );
}
