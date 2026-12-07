
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  SearchCheck,
  FileCheck2,
  ChartNoAxesCombined,
  ClipboardCheck,
  Building2,
  CheckCircle2,
  Menu,
  X,
  ChevronDown,
  LockKeyhole,
  Users,
  ScanSearch,
  FileText,
  Workflow,
  BadgeCheck,
  Eye,
  Fingerprint,
  Scale,
  Landmark,
  Sparkles,
} from "lucide-react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const services = [
    {
      number: "01",
      title: "Customer Due Diligence",
      description:
        "Build a clearer understanding of your customers through structured identity verification and due diligence processes.",
      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=85",
      icon: Fingerprint,
    },
    {
      number: "02",
      title: "Screening & Verification",
      description:
        "Support customer screening processes with practical checks and organised customer information.",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=85",
      icon: ScanSearch,
    },
    {
      number: "03",
      title: "Risk Assessment",
      description:
        "Identify, understand and document potential risks through a structured risk assessment approach.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
      icon: ChartNoAxesCombined,
    },
    {
      number: "04",
      title: "AML/CTF Programs",
      description:
        "Develop and maintain practical AML/CTF frameworks that align with your business operations.",
      image:
        "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",
      icon: FileCheck2,
    },
    {
      number: "05",
      title: "Reporting & Record Keeping",
      description:
        "Keep important compliance records organised and make reporting processes easier to manage.",
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=85",
      icon: FileText,
    },
    {
      number: "06",
      title: "Managed Compliance Support",
      description:
        "Get practical assistance to manage ongoing compliance responsibilities with greater confidence.",
      image:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85",
      icon: Users,
    },
  ];

  const industries = [
    {
      title: "Real Estate",
      description:
        "Practical compliance support for property professionals.",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=85",
      icon: Building2,
    },
    {
      title: "Accounting",
      description:
        "Organised processes for accounting and financial services.",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85",
      icon: ChartNoAxesCombined,
    },
    {
      title: "Legal & Conveyancing",
      description:
        "Support for client verification and ongoing obligations.",
      image:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=85",
      icon: Scale,
    },
    {
      title: "Trust & Company Services",
      description:
        "Structured processes for complex customer relationships.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85",
      icon: Landmark,
    },
  ];

  const process = [
    {
      number: "01",
      title: "Understand",
      description:
        "We learn about your business, operations and compliance requirements.",
    },
    {
      number: "02",
      title: "Assess",
      description:
        "We identify relevant risks and understand where your processes need support.",
    },
    {
      number: "03",
      title: "Implement",
      description:
        "We help put practical systems, processes and documentation in place.",
    },
    {
      number: "04",
      title: "Support",
      description:
        "We provide ongoing guidance to help you manage your compliance responsibilities.",
    },
  ];

  const faqs = [
    {
      question: "What is AML/CTF compliance?",
      answer:
        "AML/CTF compliance refers to the policies, procedures and controls businesses use to help prevent money laundering and the financing of terrorism.",
    },
    {
      question: "Who may need AML compliance support?",
      answer:
        "Businesses covered by applicable anti-money laundering and counter-terrorism financing laws may need to meet compliance obligations. Requirements depend on the services they provide and the relevant legislation.",
    },
    {
      question: "Can AML SoftServe help with AML/CTF programs?",
      answer:
        "AML SoftServe can help businesses understand and organise their AML/CTF processes. Contact the team to discuss the services and support currently available.",
    },
    {
      question: "How do I get started?",
      answer:
        "Get in touch with the AML SoftServe team to discuss your business, current processes and the type of compliance support you need.",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#FDFDFD] font-sans">


      {/* HERO */}
      <section className="relative overflow-hidden bg-[#FDFDFD] px-6 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24">

        <div className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-blue-100/60 blur-[110px]" />
        <div className="absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-indigo-100/40 blur-[90px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.13 },
              },
            }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65 },
                },
              }}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                Smarter AML compliance starts here
              </div>
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65 },
                },
              }}
              className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#0F172A] sm:text-6xl lg:text-[76px]"
            >
              Make compliance
              <span className="block text-[#2563EB]">
                work smarter.
              </span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65 },
                },
              }}
              className="mt-7 max-w-xl text-lg leading-8 text-slate-600"
            >
              Simplify your AML responsibilities with practical technology,
              expert guidance and smarter compliance workflows. Spend less
              time navigating complexity and more time focusing on your business.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65 },
                },
              }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#2563EB] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Talk to our team
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-3 rounded-full border border-slate-300 bg-white px-7 py-4 text-sm font-semibold text-[#0F172A] transition hover:border-blue-500 hover:text-blue-600"
              >
                Explore solutions
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65 },
                },
              }}
              className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-slate-200 pt-7"
            >
              {[
                "Practical guidance",
                "Smarter workflows",
                "Ongoing support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-slate-600"
                >
                  <CheckCircle2 size={17} className="text-[#2563EB]" />
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-blue-200" />
            <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full border border-blue-200" />

            <div className="relative overflow-hidden rounded-[2rem] bg-slate-200 shadow-2xl shadow-blue-950/15">
              <Image
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85"
                alt="Professionals collaborating in a modern office"
                width={1200}
                height={1400}
                priority
                unoptimized
                className="h-[420px] w-full object-cover md:h-[560px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 text-white">
                <p className="text-sm font-medium text-blue-100">
                  A clearer approach to
                </p>
                <p className="mt-1 text-2xl font-semibold">
                  Modern compliance management
                </p>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-5 top-10 w-[220px] rounded-2xl border border-slate-100 bg-white p-5 shadow-xl md:-left-12"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">
                    Compliance overview
                  </p>
                  <p className="font-semibold text-[#0F172A]">
                    Stay in control
                  </p>
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-4/5 rounded-full bg-[#2563EB]" />
              </div>

              <p className="mt-2 text-xs text-slate-500">
                Illustrative progress indicator
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 right-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-xl md:-right-8"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-green-50 p-2 text-green-600">
                  <CheckCircle2 size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Organised workflows
                  </p>
                  <p className="text-xs text-slate-500">
                    Keep tasks visible
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-slate-200 bg-white px-6 py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 md:grid-cols-4">
          {[
            { icon: LockKeyhole, title: "Security focused" },
            { icon: ClipboardCheck, title: "Structured processes" },
            { icon: Users, title: "Practical guidance" },
            { icon: BadgeCheck, title: "Compliance support" },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-center gap-3"
            >
              <item.icon className="text-[#2563EB]" size={23} />
              <span className="text-sm font-semibold text-[#0F172A]">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                What we do
              </div>

              <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#0F172A] md:text-5xl">
                Compliance solutions
                <span className="block text-[#2563EB]">
                  built around your business.
                </span>
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-slate-600">
                Practical services to help you understand, organise and
                manage your AML/CTF compliance responsibilities.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 font-semibold text-[#2563EB] transition hover:gap-3"
            >
              View all services
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={900}
                    height={600}
                    unoptimized
                    className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/30 to-transparent opacity-70" />

                  <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#2563EB]">
                    SERVICE {service.number}
                  </span>
                </div>

                <div className="p-7">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                    <service.icon size={24} />
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight text-[#0F172A]">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-[78px] text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <Link
                    href="/services"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] transition group-hover:gap-3"
                  >
                    Learn more
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="overflow-hidden bg-[#F3F6FC] px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative pb-7 pr-7"
          >
            <div className="absolute bottom-0 right-0 h-2/3 w-2/3 rounded-[2rem] bg-blue-200" />

            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-blue-950/10">
              <Image
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85"
                alt="Team working together on business technology"
                width={1200}
                height={900}
                unoptimized
                className="h-[480px] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-1 left-5 rounded-2xl bg-[#2563EB] p-6 text-white shadow-xl md:left-10">
              <ShieldCheck size={30} />
              <p className="mt-3 text-lg font-semibold">
                Clarity in every step
              </p>
              <p className="mt-1 text-sm text-blue-100">
                A practical approach to compliance
              </p>
            </div>
          </motion.div>

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              A smarter approach
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#0F172A] md:text-5xl">
              Less complexity.
              <span className="block text-[#2563EB]">
                More clarity.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Compliance can feel complicated. The right processes and
              support can make it easier to understand what needs to be
              done and how to manage it.
            </p>

            <div className="mt-9 space-y-7">
              {[
                {
                  icon: SearchCheck,
                  title: "Understand your customers",
                  description:
                    "Create a more structured approach to customer identification and due diligence.",
                },
                {
                  icon: ChartNoAxesCombined,
                  title: "Identify potential risks",
                  description:
                    "Bring relevant risk information together to support informed decisions.",
                },
                {
                  icon: ClipboardCheck,
                  title: "Keep processes organised",
                  description:
                    "Make it easier to manage documentation, records and ongoing compliance tasks.",
                },
              ].map((feature) => (
                <div key={feature.title} className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-sm">
                    <feature.icon size={23} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#0F172A]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden bg-[#0F172A] px-6 py-24 text-white md:px-10 md:py-32">
        <div className="absolute -right-48 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              How we work
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              A clearer path to
              <span className="block text-blue-400">
                compliance confidence.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              A straightforward approach designed to help you move from
              understanding your obligations to managing them with greater clarity.
            </p>
          </div>

          <div className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-7 hidden border-t border-dashed border-blue-400/40 lg:block" />

            {process.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-blue-400/50 bg-[#0F172A] text-lg font-bold text-blue-400">
                  {item.number}
                </div>

                <h3 className="mt-7 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-white px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Who we support
            </div>

            <h2 className="text-4xl font-semibold tracking-tight text-[#0F172A] md:text-5xl">
              Compliance support for
              <span className="block text-[#2563EB]">
                your industry.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Understand your obligations and build processes that work
              for your business environment.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    width={900}
                    height={700}
                    unoptimized
                    className="h-48 w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/50 to-transparent" />

                  <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#2563EB]">
                    <industry.icon size={22} />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[#0F172A]">
                    {industry.title}
                  </h3>

                  <p className="mt-3 min-h-[70px] text-sm leading-7 text-slate-600">
                    {industry.description}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB]"
                  >
                    Find out more
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="bg-[#F3F6FC] px-6 py-24 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Technology and support
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#0F172A] md:text-5xl">
              Bring your compliance
              <span className="block text-[#2563EB]">
                processes together.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Combine practical compliance guidance with organised
              workflows to make your day-to-day processes easier to manage.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#2563EB] px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Discuss your requirements
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-[#0F172A] p-5 shadow-2xl md:p-8">
            <div className="rounded-2xl border border-white/10 bg-white p-6 text-[#0F172A] md:p-8">

              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-sm font-semibold">
                    Compliance workspace
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Illustrative interface concept
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Workflow size={22} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-50 p-4">
                  <Eye className="text-blue-600" size={21} />
                  <p className="mt-4 text-2xl font-semibold">01</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Customer review
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <ClipboardCheck className="text-blue-600" size={21} />
                  <p className="mt-4 text-2xl font-semibold">02</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Task management
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-slate-100 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">
                    Workflow overview
                  </p>
                  <span className="text-xs text-blue-600">Example</span>
                </div>

                {[
                  "Customer verification",
                  "Risk review",
                  "Record management",
                ].map((task, index) => (
                  <div key={task} className="mt-4 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <CheckCircle2 size={17} />
                    </div>

                    <span className="text-sm text-slate-600">
                      {task}
                    </span>

                    <span className="ml-auto text-xs text-slate-400">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Frequently asked questions
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#0F172A] md:text-5xl">
              Got questions?
              <span className="block text-[#2563EB]">
                We&apos;ve got answers.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Find answers to common questions about AML/CTF compliance
              and the support available.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-[#2563EB]"
            >
              Ask us a question
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-200 transition hover:border-blue-200"
              >
                <button
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
                  aria-expanded={activeFaq === index}
                >
                  <span className="font-semibold text-[#0F172A]">
                    {faq.question}
                  </span>

                  <motion.span
                    animate={{ rotate: activeFaq === index ? 180 : 0 }}
                    className="shrink-0 text-[#2563EB]"
                  >
                    <ChevronDown size={20} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-7 text-slate-600">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 md:px-10 md:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#2563EB] px-7 py-16 text-white md:px-16 md:py-20">

          <div className="absolute -right-20 -top-40 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-5 -top-24 h-72 w-72 rounded-full border border-white/10" />

          <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">

            <div className="max-w-2xl">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-blue-100">
                Take the next step
              </p>

              <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Make your compliance journey simpler.
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-blue-100">
                Let&apos;s discuss your business and find a practical
                approach to managing your AML/CTF responsibilities.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#2563EB] transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Get in touch
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
