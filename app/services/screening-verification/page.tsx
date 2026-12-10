
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Search,
  UserCheck,
  Globe2,
  Newspaper,
  RefreshCw,
  CheckCircle2,
  Fingerprint,
  AlertTriangle,
  FileSearch,
  ScanSearch,
} from "lucide-react";
import CTA from "@/app/components/cta";

const screeningServices = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Sanctions Screening",
    description:
      "Screen customers and relevant parties against applicable sanctions lists to help identify potential restrictions and compliance concerns.",
  },
  {
    number: "02",
    icon: UserCheck,
    title: "Politically Exposed Persons",
    description:
      "Identify Politically Exposed Persons (PEPs) and relevant associates to support appropriate customer risk assessment and due diligence.",
  },
  {
    number: "03",
    icon: Newspaper,
    title: "Adverse Media Screening",
    description:
      "Review relevant negative news and publicly available information that may indicate financial crime, reputational or other risk concerns.",
  },
  {
    number: "04",
    icon: Fingerprint,
    title: "Identity Verification",
    description:
      "Support customer verification processes by checking relevant identity information and identifying potential discrepancies.",
  },
  {
    number: "05",
    icon: Globe2,
    title: "International Screening",
    description:
      "Consider relevant geographic exposure and international risk factors as part of a broader customer screening process.",
  },
  {
    number: "06",
    icon: RefreshCw,
    title: "Ongoing Customer Screening",
    description:
      "Review customer screening information over time to help identify new matches, changes and emerging risk indicators.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Identify",
    description:
      "Determine the customers, associated parties and relevant information that need to be screened.",
  },
  {
    number: "02",
    title: "Screen",
    description:
      "Review relevant sanctions, PEP and adverse media information against available customer details.",
  },
  {
    number: "03",
    title: "Review",
    description:
      "Assess potential matches, investigate relevant information and consider the customer's circumstances.",
  },
  {
    number: "04",
    title: "Monitor",
    description:
      "Establish appropriate review processes to identify relevant changes and emerging risk indicators.",
  },
];

const benefits = [
  "Greater visibility of potential customer risks",
  "Structured screening and review processes",
  "Better-informed customer risk assessments",
  "Identification of relevant screening matches",
  "Support for ongoing customer monitoring",
  "Consistent screening documentation",
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function ScreeningVerificationPage() {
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
              <ScanSearch size={16} />
              AML Compliance Services
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[62px]">
              Screening & Verification for{" "}
              <span className="text-[#C94A2E]">Informed Decisions.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              Identify potential customer risks through structured screening
              and verification processes. Build a clearer understanding of
              who you are dealing with and support more informed compliance
              decisions.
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
                href="#screening-services"
                className="inline-flex items-center gap-3 rounded-full border border-secondary/20 bg-white px-7 py-4 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary"
              >
                Explore solutions
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-slate-200 pt-7">
              <div>
                <div className="flex items-center gap-2 text-[#C94A2E]">
                  <Search size={19} />
                  <span className="text-sm font-semibold">
                    Risk Screening
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Identify relevant customer risk indicators.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#C94A2E]">
                  <ShieldCheck size={19} />
                  <span className="text-sm font-semibold">
                    Verification
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Support reliable customer checks.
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
              <Image
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85"
                alt="Professional reviewing financial and compliance information"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#213555]/60 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 w-fit max-w-[calc(100%-3.5rem)] rounded-xl border border-white/20 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#C94A2E]/10 text-[#C94A2E]">
                    <Search size={23} />
                  </div>

                  <div>
                    <p className="font-semibold text-[#213555]">
                      Screen with Confidence
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      A structured approach to customer risk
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
              Understanding Screening
            </p>

            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Know who you are dealing with. Recognise potential risks.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-slate-600">
              Screening and verification are important parts of an effective
              AML/CTF framework. They help organisations identify potential
              matches, understand relevant customer information and consider
              risks associated with their business relationships.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-600">
              AML SoftServe helps businesses establish practical screening
              processes covering sanctions, Politically Exposed Persons,
              adverse media and ongoing customer screening.
            </p>
          </div>
        </motion.div>
      </section>

      {/* SCREENING SERVICES */}
      <section
        id="screening-services"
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
              Screening processes that support better risk awareness.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              We help businesses establish consistent screening and
              verification processes across important areas of AML/CTF
              compliance.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {screeningServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.08,
                  }}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C94A2E]/40 hover:shadow-xl hover:shadow-[#213555]/5"
                >
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[#C94A2E]/10 text-[#C94A2E] transition group-hover:bg-[#C94A2E] group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <span className="text-xs font-semibold tracking-wider text-slate-400">
                    {service.number} / 06
                  </span>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-[#C94A2E]">
                    Supporting informed decisions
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
              From initial screening to ongoing reviews.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-300">
              Screening is not simply about identifying a potential match.
              It also involves reviewing relevant information, considering
              the circumstances and determining whether further action may
              be appropriate.
            </p>

            <Link
                href="/contact"
                className="mt-6 group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                Talk to our team
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-6 transition hover:bg-white/[0.08]"
              >
                <span className="text-sm font-semibold text-[#E58B76]">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {step.description}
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
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
              alt="Business professionals discussing compliance processes"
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
              The Value of Effective Screening
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Make more informed customer risk decisions.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A structured screening framework helps your organisation
              identify relevant information, review potential matches and
              support its wider AML/CTF compliance responsibilities.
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
