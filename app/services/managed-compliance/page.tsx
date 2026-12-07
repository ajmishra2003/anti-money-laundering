
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Users,
  ClipboardCheck,
  CalendarCheck,
  FileText,
  Search,
  CheckCircle2,
  Settings,
  RefreshCw,
  ChartNoAxesCombined,
  Headset,
  Clock,
  Building2,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Ongoing AML/CTF Support",
    description:
      "Practical assistance with your AML/CTF compliance arrangements to help your business maintain a consistent and structured approach.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Compliance Program Reviews",
    description:
      "Regular reviews of your AML/CTF policies, procedures and controls to identify areas that may need attention or improvement.",
  },
  {
    number: "03",
    icon: Search,
    title: "Compliance Monitoring",
    description:
      "Support with monitoring compliance activities, reviewing processes and identifying potential gaps in your existing framework.",
  },
  {
    number: "04",
    icon: FileText,
    title: "Documentation Management",
    description:
      "Assistance with maintaining policies, procedures, customer records and other important compliance documentation.",
  },
  {
    number: "05",
    icon: Users,
    title: "Staff Guidance & Training",
    description:
      "Help your team understand their compliance responsibilities through practical guidance and relevant training support.",
  },
  {
    number: "06",
    icon: RefreshCw,
    title: "Regulatory Updates & Improvements",
    description:
      "Support to review relevant regulatory developments and consider updates to your compliance processes where required.",
  },
];

const benefits = [
  "Ongoing access to compliance support",
  "A more consistent compliance approach",
  "Better visibility of compliance responsibilities",
  "Regular reviews of existing processes",
  "Organised policies and documentation",
  "Support as your business requirements change",
];

const process = [
  {
    number: "01",
    title: "Understand Your Business",
    description:
      "We learn about your operations, existing compliance arrangements and the support your business requires.",
  },
  {
    number: "02",
    title: "Review & Plan",
    description:
      "We assess your current framework and establish a practical plan around your compliance priorities.",
  },
  {
    number: "03",
    title: "Provide Ongoing Support",
    description:
      "We assist with agreed compliance activities, documentation, reviews and day-to-day guidance.",
  },
  {
    number: "04",
    title: "Review & Improve",
    description:
      "We periodically review your arrangements and help identify opportunities to strengthen your compliance framework.",
  },
];

export default function ManagedCompliancePage() {
  return (
    <main className="overflow-hidden bg-[#FDFDFD] text-[#0F172A]">
      {/* HERO */}
      <section className="relative px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-[#2563EB]">
              <Headset size={16} />
              Managed Compliance
            </span>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[62px]">
              Ongoing Compliance Support,{" "}
              <span className="text-[#2563EB]">Without the Complexity.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              Managing AML/CTF responsibilities takes time, knowledge and
              ongoing attention. Get practical compliance support to help
              maintain your framework while you focus on running your business.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-lg bg-[#2563EB] px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Discuss Managed Compliance
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="#managed-services"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-7 py-4 text-sm font-semibold text-[#0F172A] transition hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                Explore Our Services
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-slate-200 pt-7">
              <div>
                <p className="text-2xl font-semibold text-[#0F172A]">
                  Ongoing
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Compliance assistance
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#0F172A]">
                  Practical
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Business-focused support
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
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-blue-100/70 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-slate-200/70 blur-3xl" />

            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_25px_70px_rgba(15,23,42,0.10)]">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                alt="Professionals working together on business compliance"
                className="h-[300px] w-full rounded-xl object-cover sm:h-[420px]"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-9 sm:left-9 sm:right-9">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F172A]">
                      Managed Compliance Support
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Guidance, reviews and ongoing assistance
                    </p>
                  </div>
                  <CheckCircle2
                    className="ml-auto shrink-0 text-[#2563EB]"
                    size={23}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-y border-slate-100 bg-slate-50/80 px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
              Compliance That Works With You
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Keep your compliance framework moving forward.
            </h2>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              AML/CTF compliance is not a one-time task. Your business needs
              processes that are maintained, reviewed and adapted as your
              operations and regulatory obligations evolve.
            </p>
            <p>
              Managed compliance support provides access to practical
              assistance with agreed compliance activities. It can help your
              team manage ongoing responsibilities, maintain documentation and
              identify areas where additional attention may be needed.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="managed-services"
        className="scroll-mt-24 px-6 py-20 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
              What We Can Support
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Compliance assistance that fits your business.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              From regular reviews to practical guidance, our managed
              compliance services are designed to support your ongoing
              compliance requirements.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(15,23,42,0.07)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] transition group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon size={23} />
                    </div>
                    <span className="text-sm font-semibold text-slate-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold text-[#0F172A]">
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

      {/* BENEFITS */}
      <section className="bg-[#0F172A] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85"
              alt="Business team discussing compliance and operations"
              className="h-[350px] w-full rounded-2xl object-cover sm:h-[470px]"
            />

            <div className="absolute -bottom-6 right-5 rounded-xl bg-[#2563EB] p-5 shadow-xl sm:right-8 sm:p-6">
              <Users size={30} />
              <p className="mt-3 text-lg font-semibold">
                Ongoing Support
              </p>
              <p className="mt-1 text-sm text-blue-100">
                A practical compliance partner
              </p>
            </div>
          </motion.div>

          <div className="lg:pl-5">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
              Why Managed Compliance
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              More support. Better visibility. Greater confidence.
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              Having an organised approach to ongoing compliance can help your
              business stay on top of responsibilities and make informed
              decisions about its compliance framework.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-1 shrink-0 text-blue-400"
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
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
              How It Works
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              A clear approach to ongoing compliance.
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              We work with your business to understand its needs and provide
              support around agreed compliance priorities.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative border-t-2 border-blue-100 pt-7"
              >
                <span className="text-sm font-bold tracking-wider text-[#2563EB]">
                  STEP {step.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-[#0F172A]">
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

    </main>
  );
}
