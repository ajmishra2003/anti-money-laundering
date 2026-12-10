
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  ClipboardCheck,
  FileText,
  Users,
  GraduationCap,
  Search,
  CheckCircle2,
  RefreshCw,
  Target,
  LockKeyhole,
} from "lucide-react";
import CTA from "@/app/components/cta";

const programComponents = [
  {
    number: "01",
    icon: FileText,
    title: "AML/CTF Policies & Procedures",
    description:
      "Develop clear policies and procedures that outline how your organisation identifies, assesses and manages money laundering and terrorism financing risks.",
    points: [
      "Documented compliance policies",
      "Practical operational procedures",
      "Defined roles and responsibilities",
    ],
  },
  {
    number: "02",
    icon: Target,
    title: "Risk-Based Controls",
    description:
      "Establish controls that reflect your organisation's risk exposure and support proportionate compliance measures across business activities.",
    points: [
      "Risk-based compliance measures",
      "Appropriate internal controls",
      "Risk mitigation procedures",
    ],
  },
  {
    number: "03",
    icon: Users,
    title: "Roles & Responsibilities",
    description:
      "Define accountability within your organisation so relevant personnel understand their AML/CTF responsibilities and compliance obligations.",
    points: [
      "Compliance responsibilities",
      "Management oversight",
      "Internal accountability structures",
    ],
  },
  {
    number: "04",
    icon: GraduationCap,
    title: "Staff Training & Awareness",
    description:
      "Support employees in understanding relevant financial crime risks, internal procedures and their responsibilities within the compliance framework.",
    points: [
      "AML/CTF awareness training",
      "Role-specific guidance",
      "Ongoing staff education",
    ],
  },
  {
    number: "05",
    icon: Search,
    title: "Monitoring & Internal Reviews",
    description:
      "Establish review and monitoring arrangements to help evaluate whether your AML/CTF controls remain appropriate and effective.",
    points: [
      "Compliance monitoring processes",
      "Internal review arrangements",
      "Identification of control gaps",
    ],
  },
  {
    number: "06",
    icon: RefreshCw,
    title: "Program Maintenance",
    description:
      "Keep your AML/CTF framework aligned with relevant changes to your business activities, risk profile and applicable regulatory requirements.",
    points: [
      "Periodic program reviews",
      "Policy and procedure updates",
      "Continuous improvement",
    ],
  },
];

const implementationSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand your business model, operations, customers and relevant AML/CTF compliance obligations.",
  },
  {
    number: "02",
    title: "Assess",
    description:
      "Consider your organisation's financial crime risks and identify areas that require appropriate controls.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Establish policies, procedures, responsibilities and controls that reflect your business and risk exposure.",
  },
  {
    number: "04",
    title: "Review",
    description:
      "Evaluate the program periodically and identify opportunities to improve its ongoing effectiveness.",
  },
];

const benefits = [
  "Clearer compliance responsibilities",
  "Documented policies and procedures",
  "Controls aligned with business risks",
  "Improved staff awareness",
  "Structured monitoring and review",
  "A framework that supports ongoing improvement",
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function AMLCTFProgramsPage() {
  return (
    <main className="overflow-hidden bg-[#FAF9F6] text-[#213555]">

      {/* HERO SECTION */}
      <section className="relative px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#C94A2E]/10 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-16">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#C94A2E]/20 bg-[#C94A2E]/10 px-4 py-2 text-sm font-medium text-[#C94A2E]">
              <ShieldCheck size={16} />
              AML Compliance Services
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[62px]">
              AML/CTF Programs Built Around{" "}
              <span className="text-[#C94A2E]">Your Business.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              Establish a practical AML/CTF compliance framework with clear
              policies, defined responsibilities and appropriate controls.
              Build processes that help your organisation manage its
              compliance obligations with confidence.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                Discuss Your Requirements
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <Link
                href="#program-components"
                className="inline-flex items-center gap-3 rounded-full border border-secondary/20 bg-white px-7 py-4 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary"
              >
                Explore Program Components
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>


              
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-slate-200 pt-7">
              <div>
                <div className="flex items-center gap-2 text-[#C94A2E]">
                  <ClipboardCheck size={19} />
                  <span className="text-sm font-semibold">
                    Clear Framework
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Documented policies and procedures.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#C94A2E]">
                  <LockKeyhole size={19} />
                  <span className="text-sm font-semibold">
                    Practical Controls
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Measures aligned with your risk exposure.
                </p>
              </div>
            </div>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[390px] overflow-hidden rounded-2xl sm:h-[480px] lg:h-[550px]">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85"
                alt="Professionals reviewing business compliance documents"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#213555]/65 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 w-fit max-w-[calc(100%-3.5rem)] rounded-xl border border-white/20 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#C94A2E]/10 text-[#C94A2E]">
                    <ShieldCheck size={23} />
                  </div>

                  <div>
                    <p className="font-semibold text-[#213555]">
                      A Stronger Compliance Framework
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Practical policies, processes and controls
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-5 -top-5 -z-10 h-36 w-36 rounded-full bg-[#C94A2E]/15 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 -z-10 h-40 w-40 rounded-full bg-[#C94A2E]/10 blur-2xl" />
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-y border-slate-100 bg-[#F1EDE7] px-6 py-20 md:px-10 md:py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center"
        >
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#C94A2E]">
              Understanding AML/CTF Programs
            </p>

            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              More than policies. A framework your business can follow.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-slate-600">
              An AML/CTF program brings together the policies, procedures
              and controls an organisation uses to manage its money
              laundering and terrorism financing risks.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-600">
              A well-structured framework helps clarify responsibilities,
              guide day-to-day compliance activities and support consistent
              processes across your organisation.
            </p>
          </div>
        </motion.div>
      </section>

      {/* PROGRAM COMPONENTS */}
      <section
        id="program-components"
        className="scroll-mt-24 px-6 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-14 max-w-2xl"
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#C94A2E]">
              What Your Program Covers
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              The key components of an effective AML/CTF program.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Build a compliance framework around the processes, controls
              and responsibilities relevant to your organisation.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programComponents.map((component, index) => {
              const Icon = component.icon;

              return (
                <motion.article
                  key={component.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.08,
                  }}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C94A2E]/30 hover:shadow-xl hover:shadow-slate-900/5"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C94A2E]/10 text-[#C94A2E] transition group-hover:bg-[#C94A2E] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-sm font-semibold tracking-wider text-slate-400">
                      {component.number} / 06
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold tracking-tight">
                    {component.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {component.description}
                  </p>

                  <div className="my-6 h-px bg-slate-100" />

                  <ul className="space-y-3">
                    {component.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-[#C94A2E]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* IMPLEMENTATION PROCESS */}
      <section className="bg-[#213555] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#C94A2E]">
                Our Approach
              </p>

              <h2 className="max-w-lg text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
                A practical process from planning to ongoing review.
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-slate-300">
                Every organisation has different operations and risk
                exposures. We focus on developing a framework that reflects
                your business and supports its compliance responsibilities.
              </p>
              <Link
                href="/contact"
                className="mt-6 group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                Discuss Your AML/CTF Program
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {implementationSteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-[#C94A2E]/40 hover:bg-white/[0.08]"
                >
                  <span className="text-sm font-semibold text-[#C94A2E]">
                    {step.number}
                  </span>

                  <h3 className="mt-5 text-xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[380px] overflow-hidden rounded-2xl sm:h-[470px]"
          >
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
              alt="Business team working together on compliance planning"
              loading="lazy"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#213555]/70 to-transparent" />

            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-sm font-medium text-white/80">
                Better compliance foundations
              </p>
              <h3 className="mt-2 max-w-sm text-2xl font-semibold">
                Bringing policies, people and processes together.
              </h3>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#C94A2E]">
              Why It Matters
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Create a framework that supports everyday compliance.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A practical AML/CTF program gives your team a clearer
              understanding of what needs to be done, who is responsible
              and how relevant risks should be managed.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#C94A2E]"
                  />
                  <span className="text-sm leading-6 text-slate-700">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
     <CTA />
    </main>
  );
}
