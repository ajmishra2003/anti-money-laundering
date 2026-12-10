"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  ClipboardList,
  Search,
  ShieldCheck,
  Database,
  Clock,
  CheckCircle2,
  FolderOpen,
  FileCheck,
} from "lucide-react";
import CTA from "@/app/components/cta";

const records = [
  {
    number: "01",
    icon: FileText,
    title: "Customer Due Diligence Records",
    description:
      "Maintain clear records of customer identification, verification checks, risk assessments and ongoing due diligence activities.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Transaction Records",
    description:
      "Keep organised transaction information and supporting documentation to help demonstrate monitoring and review activities.",
  },
  {
    number: "03",
    icon: Search,
    title: "Screening & Monitoring Records",
    description:
      "Document screening outcomes, alerts, investigations and decisions made during customer and transaction monitoring.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Compliance & Reporting Records",
    description:
      "Keep evidence of compliance activities, internal reporting processes, escalation decisions and relevant submissions.",
  },
  {
    number: "05",
    icon: Database,
    title: "Policies & Procedures",
    description:
      "Store current AML/CTF policies, procedures, risk assessments and supporting documents in a structured location.",
  },
  {
    number: "06",
    icon: Clock,
    title: "Training & Review Records",
    description:
      "Maintain records of staff training, program reviews, internal assessments and compliance improvements.",
  },
];

const benefits = [
  "Clear and organised compliance documentation",
  "Easier access to important business records",
  "Better visibility over compliance activities",
  "Improved audit and review preparation",
  "Consistent record management processes",
  "Greater confidence in ongoing compliance",
];

const steps = [
  {
    number: "01",
    title: "Review Existing Records",
    description:
      "We review your current documentation, record management processes and existing compliance arrangements.",
  },
  {
    number: "02",
    title: "Identify Requirements",
    description:
      "We identify the records your business needs to maintain and highlight gaps in your current approach.",
  },
  {
    number: "03",
    title: "Establish a Framework",
    description:
      "We help organise documentation, define responsibilities and establish practical record-keeping procedures.",
  },
  {
    number: "04",
    title: "Maintain & Improve",
    description:
      "We support ongoing reviews and improvements to help keep your records accurate, accessible and up to date.",
  },
];

export default function ReportingRecordKeepingPage() {
  return (
    <main className="overflow-hidden bg-[#FAF9F6] text-[#213555]">
      {/* HERO */}
      <section className="relative px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#C94A2E]/20 bg-[#C94A2E]/10 px-4 py-2 text-sm font-semibold text-[#C94A2E]">
              <FileCheck size={16} />
              Reporting & Record Keeping
            </span>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#213555] sm:text-5xl lg:text-[62px]">
              Keep Your Compliance Records{" "}
              <span className="text-[#C94A2E]">Clear & Organised.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              Strong record keeping helps your business demonstrate its
              compliance activities, maintain accountability and access
              important information when it matters.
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
                href="#record-types"
                className="inline-flex items-center gap-3 rounded-full border border-secondary/20 bg-white px-7 py-4 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary"
              >
                Explore Our Approach
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-slate-200 pt-7">
              <div>
                <p className="text-2xl font-semibold text-[#213555]">
                  Structured
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Documentation processes
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#213555]">
                  Accessible
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Organised business records
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#C94A2E]/10 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-[#213555]/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_25px_70px_rgba(33,53,85,0.10)]">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85"
                alt="Professional reviewing business records and documentation"
                className="h-[300px] w-full rounded-xl object-cover sm:h-[420px]"
              />

              <div className="absolute bottom-7 left-7 right-7 w-fit max-w-[calc(100%-3.5rem)] rounded-xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-9 sm:left-9 sm:right-9">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C94A2E]/10 text-[#C94A2E]">
                    <FolderOpen size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-[#213555]">
                      Compliance Documentation
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Organised. Accessible. Accountable.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-y border-slate-200 bg-[#F1EDE7] px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C94A2E]">
              Why Record Keeping Matters
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Good records support better compliance decisions.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              Record keeping is an important part of an effective AML/CTF
              compliance framework. Businesses need to maintain relevant
              information and supporting documents to demonstrate how their
              compliance processes operate.
            </p>
            <p>
              Without a consistent approach, important information can become
              difficult to locate, review or maintain. A practical record
              management framework helps bring structure to your documentation
              and supports more consistent compliance practices.
            </p>
          </div>
        </div>
      </section>

      {/* RECORD TYPES */}
      <section
        id="record-types"
        className="scroll-mt-24 px-6 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C94A2E]">
              What We Help You Manage
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              A structured approach to your compliance records.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              We help businesses establish practical processes for managing
              important AML/CTF documentation and maintaining clear records of
              their compliance activities.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {records.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C94A2E]/40 hover:shadow-[0_18px_45px_rgba(33,53,85,0.07)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C94A2E]/10 text-[#C94A2E] transition group-hover:bg-[#C94A2E] group-hover:text-white">
                      <Icon size={23} />
                    </div>
                    <span className="text-sm font-semibold text-slate-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold text-[#213555]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* IMAGE + BENEFITS */}
      <section className="bg-[#213555] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85"
              alt="Business documentation and financial records"
              className="h-[350px] w-full rounded-2xl object-cover sm:h-[470px]"
            />
            <div className="absolute -bottom-6 right-5 rounded-xl bg-[#C94A2E] p-5 shadow-xl sm:right-8 sm:p-6">
              <FileCheck size={30} />
              <p className="mt-3 text-lg font-semibold">
                Better Record Management
              </p>
              <p className="mt-1 text-sm text-white/80">
                Built around your processes
              </p>
            </div>
          </motion.div>

          <div className="lg:pl-5">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E58B76]">
              The Benefits
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Make your compliance information easier to manage.
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              A well-organised record-keeping process helps your team maintain
              visibility, access supporting information and demonstrate
              compliance activities more effectively.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-1 shrink-0 text-[#E58B76]"
                  />
                  <p className="text-sm leading-6 text-slate-200">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C94A2E]">
              Our Approach
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              From documentation gaps to a clear process.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              We take a practical approach to helping your business organise
              and maintain its compliance records.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative border-t-2 border-[#C94A2E]/25 pt-7"
              >
                <span className="text-sm font-bold tracking-wider text-[#C94A2E]">
                  STEP {step.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-[#213555]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <CTA  />
    </main>
  );
}