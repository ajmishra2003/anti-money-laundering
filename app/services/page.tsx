
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Search,
  FileCheck,
  ClipboardCheck,
  FolderCheck,
  Users,
  ArrowUpRight,
  CheckCircle2,
  ArrowRight,
  Fingerprint,
  Scale,
  Building2,
  LockKeyhole,
} from "lucide-react";

const services = [
  {
    number: "01",
    id: "customer-due-diligence",
    title: "Customer Due Diligence",
    subtitle: "Know your customers. Manage your risk.",
    href: "/services/customer-due-diligence",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85",
    description:
      "Build a clear understanding of your customers through structured identity checks, background reviews and risk-based due diligence processes.",
    icon: ShieldCheck,
    features: [
      "Customer identification and verification",
      "Beneficial ownership identification",
      "Customer risk profiling",
      "Enhanced Due Diligence (EDD)",
    ],
  },
  {
    number: "02",
    id: "screening-verification",
    title: "Screening & Verification",
    subtitle: "Make informed decisions with confidence.",
    href: "/services/screening-verification",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=85",
    description:
      "Identify potential risks through reliable screening processes that help businesses understand who they are dealing with.",
    icon: Search,
    features: [
      "Sanctions screening",
      "Politically Exposed Persons checks",
      "Adverse media screening",
      "Ongoing customer screening",
    ],
  },
  {
    number: "03",
    id: "risk-assessment",
    title: "Risk Assessment",
    subtitle: "Understand risks before they become problems.",
    href: "/services/risk-assessment",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
    description:
      "Evaluate your organisation's exposure to money laundering and terrorism financing risks through structured assessments.",
    icon: FileCheck,
    features: [
      "Business-wide risk assessments",
      "Customer risk assessments",
      "Product and service risk reviews",
      "Geographic risk analysis",
    ],
  },
  {
    number: "04",
    id: "aml-ctf-programs",
    title: "AML/CTF Programs",
    subtitle: "Build a stronger compliance foundation.",
    href: "/services/aml-ctf-programs",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",
    description:
      "Develop practical AML/CTF policies, procedures and controls that align with your business operations and applicable obligations.",
    icon: ClipboardCheck,
    features: [
      "AML/CTF policy development",
      "Compliance framework design",
      "Internal controls and procedures",
      "Program reviews and updates",
    ],
  },
  {
    number: "05",
    id: "reporting-record-keeping",
    title: "Reporting & Record Keeping",
    subtitle: "Stay organised. Stay accountable.",
    href: "/services/reporting-record-keeping",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=85",
    description:
      "Establish effective reporting and documentation processes to support transparency, regulatory obligations and ongoing compliance.",
    icon: FolderCheck,
    features: [
      "Regulatory reporting support",
      "Suspicious matter reporting processes",
      "Transaction monitoring records",
      "Compliance documentation",
    ],
  },
  {
    number: "06",
    id: "managed-compliance",
    title: "Managed Compliance",
    subtitle: "Expert support when your business needs it.",
    href: "/services/managed-compliance",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=85",
    description:
      "Access ongoing compliance support to help manage AML/CTF responsibilities, maintain processes and strengthen your compliance operations.",
    icon: Users,
    features: [
      "Ongoing compliance support",
      "Compliance framework maintenance",
      "Policy and procedure reviews",
      "Operational compliance assistance",
    ],
  },
];

const benefits = [
  {
    icon: Fingerprint,
    title: "Risk-based approach",
    description:
      "Compliance processes designed around your business, customers and risk exposure.",
  },
  {
    icon: Scale,
    title: "Regulatory alignment",
    description:
      "Practical guidance to help address relevant AML/CTF regulatory obligations.",
  },
  {
    icon: Building2,
    title: "Business-focused solutions",
    description:
      "Compliance frameworks that work alongside your day-to-day business operations.",
  },
  {
    icon: LockKeyhole,
    title: "Stronger controls",
    description:
      "Structured processes that support accountability, consistency and oversight.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-[#FDFDFD] text-[#0F172A]">

      {/* HERO SECTION */}
      <section className="relative px-6 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              <span className="text-xs font-semibold uppercase tracking-[2px] text-blue-700">
                Our Services
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.15] tracking-tight text-[#0F172A] sm:text-5xl md:text-6xl">
              Compliance solutions built around{" "}
              <span className="text-blue-600">your business.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              From customer due diligence to ongoing compliance management,
              we help businesses establish practical AML/CTF processes and
              navigate their compliance responsibilities with confidence.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="#all-services"
                className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Explore Our Services
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
              >
                Talk to Our Team
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-slate-200 pt-7">
              <div>
                <p className="text-2xl font-semibold">06</p>
                <p className="mt-1 text-xs text-slate-500">Core services</p>
              </div>

              <div className="h-12 w-px bg-slate-200" />

              <div>
                <p className="text-2xl font-semibold">AML/CTF</p>
                <p className="mt-1 text-xs text-slate-500">Compliance focus</p>
              </div>

              <div className="h-12 w-px bg-slate-200" />

              <div>
                <p className="text-2xl font-semibold">Risk</p>
                <p className="mt-1 text-xs text-slate-500">Based approach</p>
              </div>
            </div>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[560px]"
          >
            <div className="relative h-[400px] overflow-hidden rounded-[28px] sm:h-[520px]">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=90"
                alt="Modern professional business office"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/10 to-transparent" />

              <div className="absolute bottom-0 left-0 p-7 sm:p-10">
                <span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                  AML & CTF Solutions
                </span>

                <h3 className="mt-5 max-w-sm text-3xl font-semibold leading-tight text-white">
                  Building confidence through better compliance.
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-200">
                  Practical strategies, structured processes and a
                  risk-focused approach to compliance.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-xl sm:block md:-left-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Risk-focused solutions
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    A structured approach
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-y border-slate-100 bg-slate-50/70 px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-blue-600">
              What We Do
            </p>

            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Practical compliance. Clear processes. Better confidence.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-slate-600">
              AML compliance is more than meeting regulatory requirements.
              It is about understanding your risks, implementing appropriate
              controls and creating processes your team can follow.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Our services cover key areas of AML/CTF compliance, helping
              organisations develop and maintain a structured approach
              suited to their business activities.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="all-services"
        className="scroll-mt-24 px-6 py-24 md:px-10 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mb-16 max-w-2xl"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-blue-600">
              What We Offer
            </p>

            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Our expertise, across every stage of compliance.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Explore our range of AML/CTF services designed to help
              businesses manage risk and build effective compliance practices.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.1,
                  }}
                  className="group scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/10"
                >
                  {/* SERVICE IMAGE */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 to-transparent" />

                    <span className="absolute bottom-5 left-6 text-sm font-semibold text-white">
                      {service.number} / 06
                    </span>

                    <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-lg">
                      <Icon size={23} />
                    </div>
                  </div>

                  {/* SERVICE CONTENT */}
                  <div className="p-7">
                    <h3 className="text-xl font-semibold tracking-tight text-[#0F172A]">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-blue-600">
                      {service.subtitle}
                    </p>

                    <p className="mt-4 min-h-[100px] text-sm leading-7 text-slate-600">
                      {service.description}
                    </p>

                    <div className="my-6 h-px bg-slate-100" />

                    <ul className="mb-7 space-y-3">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0 text-blue-600"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* SERVICE PAGE LINK */}
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] transition group-hover:text-blue-600"
                    >
                      {service.id === "customer-due-diligence"
                        ? "Explore Service"
                        : "Enquire About This Service"}

                      <ArrowUpRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPROACH SECTION */}
      <section className="bg-[#0F172A] px-6 py-24 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-5 text-xs font-semibold uppercase tracking-[2px] text-blue-400">
                Our Approach
              </p>

              <h2 className="max-w-lg text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
                Compliance should work for your business.
              </h2>

              <p className="mt-7 max-w-lg text-base leading-8 text-slate-400">
                Every organisation has different operations, customers and
                risk exposures. We focus on practical solutions that help
                bring clarity to your compliance responsibilities.
              </p>

              <Link
                href="/about"
                className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-white"
              >
                Learn More About Us
                <ArrowRight size={17} />
              </Link>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:border-blue-400/40 hover:bg-white/[0.07]"
                  >
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                      <Icon size={23} />
                    </div>

                    <h3 className="text-lg font-semibold text-white">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {benefit.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE FEATURE SECTION */}
      <section className="px-6 py-24 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="h-[350px] overflow-hidden rounded-3xl sm:h-[460px]">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=90"
                alt="Business professionals collaborating"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 right-5 rounded-2xl bg-blue-600 p-5 text-white shadow-xl sm:right-8 sm:p-7">
              <ShieldCheck size={30} />
              <p className="mt-3 text-lg font-semibold">
                Compliance first
              </p>
              <p className="mt-1 text-xs text-blue-100">
                A practical approach to risk
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="pt-5 lg:pl-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[2px] text-blue-600">
              Working Together
            </p>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              The right compliance support makes a difference.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Effective compliance requires more than policies and procedures.
              It takes the right processes, clear responsibilities and an
              understanding of the risks your business faces.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Our approach focuses on helping businesses create practical
              compliance processes that support their operations.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
            >
              Discover Our Approach
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FINAL SECTION */}
      <section className="px-6 pb-28 pt-10 md:px-10 md:pb-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <ShieldCheck size={29} />
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[2px] text-blue-600">
            A Structured Approach
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            Stronger compliance starts with understanding your risks.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600">
            The right compliance approach begins with understanding your
            business, identifying relevant risks and putting appropriate
            processes in place.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Contact Our Team
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
