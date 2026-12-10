"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  ArrowRight,
  ShieldCheck,
  UserCheck,
  FileSearch,
  Building2,
  ClipboardCheck,
  RefreshCw,
  CheckCircle2,
  Search,
  Fingerprint,
  LockKeyhole,
} from "lucide-react";
import CTA from "@/app/components/cta";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const services = [
  {
    icon: UserCheck,
    title: "Customer Identification",
    description:
      "Establish the identity of your customers through appropriate identification and verification processes.",
  },
  {
    icon: FileSearch,
    title: "Identity Verification",
    description:
      "Verify customer information using reliable documentation and suitable verification procedures.",
  },
  {
    icon: Building2,
    title: "Beneficial Ownership",
    description:
      "Identify and understand the individuals who ultimately own or control a business or legal entity.",
  },
  {
    icon: Search,
    title: "Risk Profiling",
    description:
      "Assess customer risk based on relevant factors, business relationships and available information.",
  },
  {
    icon: RefreshCw,
    title: "Ongoing Due Diligence",
    description:
      "Review customer information and relationships to identify changes that may affect their risk profile.",
  },
  {
    icon: ClipboardCheck,
    title: "Record Keeping",
    description:
      "Maintain organised customer due diligence records to support internal processes and compliance obligations.",
  },
];

const benefits = [
  "Clear customer identification processes",
  "Consistent verification procedures",
  "Better visibility of customer risk",
  "Structured beneficial ownership checks",
  "Ongoing customer information reviews",
  "Organised compliance documentation",
];

export default function CustomerDueDiligencePage() {
  return (
    <main className="overflow-hidden bg-[#FAF9F6] text-[#213555]">

      {/* HERO */}
      <section className="relative px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-16">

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
              Customer Due Diligence for{" "}
              <span className="text-[#C94A2E]">Stronger Compliance.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              Understand who your customers are, assess potential risks and
              establish reliable due diligence processes that support your
              organisation&apos;s AML/CTF obligations.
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
                href="#our-services"
                className="inline-flex items-center gap-3 rounded-full border border-secondary/20 bg-white px-7 py-4 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary"
              >
                Explore Our Services
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-slate-200 pt-7">
              <div>
                <div className="flex items-center gap-2 text-[#C94A2E]">
                  <Fingerprint size={19} />
                  <span className="text-sm font-semibold">Identity Focus</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Understand and verify customer identities.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#C94A2E]">
                  <LockKeyhole size={19} />
                  <span className="text-sm font-semibold">Risk Awareness</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Build a clearer picture of customer risk.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[390px] overflow-hidden rounded-2xl sm:h-[480px] lg:h-[550px]">
              <Image
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85"
                alt="Professionals reviewing customer compliance documentation"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#213555]/50 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 w-fit max-w-[calc(100%-3.5rem)] rounded-xl border border-white/20 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#C94A2E]/10 text-[#C94A2E]">
                    <ShieldCheck size={23} />
                  </div>
                  <div>
                    <p className="font-semibold text-[#213555]">
                      Know Your Customer
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      A structured approach to customer due diligence
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-5 -top-5 -z-10 h-36 w-36 rounded-full bg-[#C94A2E]/10 blur-3xl" />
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
              Understanding CDD
            </p>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Know your customers. Understand your risks.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-slate-600">
              Customer Due Diligence (CDD) is an important part of an effective
              Anti-Money Laundering and Counter-Terrorism Financing (AML/CTF)
              framework. It helps organisations establish who they are dealing
              with, understand the nature of customer relationships and identify
              potential risks.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-600">
              AML SoftServe helps businesses develop practical CDD processes
              that support their compliance framework and provide a consistent
              approach to customer onboarding and ongoing reviews.
            </p>
          </div>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section
        id="our-services"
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
              What We Help With
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              A structured approach to customer due diligence.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              From initial customer identification to ongoing monitoring, we
              help establish processes that support informed compliance
              decisions.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C94A2E]/40 hover:shadow-xl hover:shadow-[#C94A2E]/5"
                >
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[#C94A2E]/10 text-[#C94A2E] transition group-hover:bg-[#C94A2E] group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-[#C94A2E]">
                    Supporting your compliance framework
                    <ArrowRight size={15} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-[#213555] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#E58B76]">
              Our Approach
            </p>

            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Practical processes. Better-informed decisions.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-300">
              Effective due diligence should be appropriate to the nature and
              level of risk. We focus on helping businesses establish clear,
              consistent processes that can be integrated into their broader
              AML/CTF framework.
            </p>


              <Link href="/contact"
                className=" mt-5 group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                Talk to our team
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                number: "01",
                title: "Understand",
                description:
                  "Establish the customer relationship and information requirements.",
              },
              {
                number: "02",
                title: "Verify",
                description:
                  "Apply appropriate identification and verification procedures.",
              },
              {
                number: "03",
                title: "Assess",
                description:
                  "Consider relevant customer risk factors and circumstances.",
              },
              {
                number: "04",
                title: "Review",
                description:
                  "Keep customer information and risk assessments up to date.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-6 transition hover:bg-white/[0.08]"
              >
                <span className="text-sm font-semibold text-[#E58B76]">
                  {item.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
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
            <Image
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85"
              alt="Business professionals collaborating on compliance processes"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#C94A2E]">
              The Value of Effective CDD
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Build confidence into your customer processes.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A well-designed CDD framework can help your organisation maintain
              consistent customer information, identify relevant risks and
              support its wider compliance responsibilities.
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