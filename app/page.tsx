
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import cta from "./components/cta";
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
  ChevronDown,
  LockKeyhole,
  Users,
  FileText,
  Workflow,
  BadgeCheck,
  Eye,
  Fingerprint,
  Scale,
  Landmark,
  ScanSearch,
} from "lucide-react";
import CTA from "./components/cta";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const services = [
    {
      number: "01",
      title: "Customer Due Diligence",
      description:
        "Build a clearer understanding of your customers through structured identity verification and due diligence processes.",
      image: "images/home/customer.jpg",
      icon: Fingerprint,
    },
    {
      number: "02",
      title: "Screening & Verification",
      description:
        "Support customer screening processes with practical checks and organised customer information.",
      image: "images/home/screening.jpg",
      icon: ScanSearch,
    },
    {
      number: "03",
      title: "Risk Assessment",
      description:
        "Identify, understand and document potential risks through a structured risk assessment approach.",
      image: "images/home/risk.jpg",
      icon: ChartNoAxesCombined,
    },
    {
      number: "04",
      title: "AML/CTF Programs",
      description:
        "Develop and maintain practical AML/CTF frameworks that align with your business operations.",
      image: "images/home/alm.jpg",
      icon: FileCheck2,
    },
    {
      number: "05",
      title: "Reporting & Record Keeping",
      description:
        "Keep important compliance records organised and make reporting processes easier to manage.",
      image: "images/home/reporting.jpg",
      icon: FileText,
    },
    {
      number: "06",
      title: "Managed Compliance Support",
      description:
        "Get practical assistance to manage ongoing compliance responsibilities with greater confidence.",
      image: "images/home/hero.jpg",
      icon: Users,
    },
  ];

  const industries = [
    {
      title: "Real Estate",
      description:
        "Practical compliance support for property professionals.",
      image: "images/home/estate.jpg",
      icon: Building2,
    },
    {
      title: "Accounting",
      description:
        "Organised processes for accounting and financial services.",
      image: "images/home/complexity.jpg",
      icon: ChartNoAxesCombined,
    },
    {
      title: "Legal & Conveyancing",
      description:
        "Support for client verification and ongoing obligations.",
      image: "images/home/legal.jpg",
      icon: Scale,
    },
    {
      title: "Trust & Company Services",
      description:
        "Structured processes for complex customer relationships.",
      image: "images/home/trust.jpg",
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
    <main className="overflow-hidden bg-background font-sans">

      {/* HERO */}
      <section className="relative overflow-hidden bg-background px-6 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24">

        <div className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-[#C94A2E]/10 blur-[110px]" />
        <div className="absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-[#213555]/10 blur-[90px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.13 } },
            }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
              }}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Smarter AML compliance starts here
              </div>
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
              }}
              className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-secondary sm:text-6xl lg:text-[76px]"
            >
              Make compliance
              <span className="block text-primary">
                work smarter.
              </span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
              }}
              className="mt-7 max-w-xl text-lg leading-8 text-text"
            >
              Simplify your AML responsibilities with practical technology,
              expert guidance and smarter compliance workflows. Spend less
              time navigating complexity and more time focusing on your business.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
              }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                Talk to our team
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-3 rounded-full border border-secondary/20 bg-white px-7 py-4 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary"
              >
                Explore solutions
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
              }}
              className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-secondary/15 pt-7"
            >
              {[
                "Practical guidance",
                "Smarter workflows",
                "Ongoing support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-medium text-text">
                  <CheckCircle2 size={17} className="text-primary" />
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
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-primary/30" />
            <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full border border-secondary/20" />

            <div className="relative overflow-hidden rounded-[2rem] bg-secondary shadow-2xl shadow-secondary/15">
              <Image
                src="images/home/hero.jpg"
                alt="Professionals collaborating in a modern office"
                width={1200}
                height={1400}
                priority
                unoptimized
                className="h-[420px] w-full object-cover md:h-[560px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#213555]/80 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 text-white">
                <p className="text-sm font-medium text-white/75">
                  A clearer approach to
                </p>
                <p className="mt-1 text-2xl font-semibold">
                  Modern compliance management
                </p>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-5 top-10 w-[220px] rounded-2xl border border-secondary/10 bg-white p-5 shadow-xl md:-left-12"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <p className="text-xs text-text">Compliance overview</p>
                  <p className="font-semibold text-secondary">Stay in control</p>
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#EDEAE4]">
                <div className="h-full w-4/5 rounded-full bg-primary" />
              </div>

              <p className="mt-2 text-xs text-text">
                Illustrative progress indicator
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-7 right-3 rounded-2xl border border-secondary/10 bg-white p-5 shadow-xl md:-right-8"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-[#E9F1E9] p-2 text-[#3E7652]">
                  <CheckCircle2 size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-secondary">Organised workflows</p>
                  <p className="text-xs text-text">Keep tasks visible</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-secondary/10 bg-white px-6 py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 md:grid-cols-4">
          {[
            { icon: LockKeyhole, title: "Security focused" },
            { icon: ClipboardCheck, title: "Structured processes" },
            { icon: Users, title: "Practical guidance" },
            { icon: BadgeCheck, title: "Compliance support" },
          ].map((item) => (
            <div key={item.title} className="flex items-center justify-center gap-3">
              <item.icon className="text-primary" size={23} />
              <span className="text-sm font-semibold text-secondary">{item.title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-background px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" />
                What we do
              </div>

              <h2 className="text-4xl font-semibold leading-tight tracking-tight text-secondary md:text-5xl">
                Compliance solutions
                <span className="block text-primary">
                  built around your business.
                </span>
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-text">
                Practical services to help you understand, organise and
                manage your AML/CTF compliance responsibilities.
              </p>
            </div>

            <Link href="/services" className="inline-flex shrink-0 items-center gap-2 font-semibold text-primary transition hover:gap-3">
              View all services <ArrowRight size={18} />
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
                className="group overflow-hidden rounded-2xl border border-secondary/10 bg-white transition duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl hover:shadow-secondary/5"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#213555]/30 to-transparent opacity-70" />
                  <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-primary">
                    SERVICE {service.number}
                  </span>
                </div>

                <div className="p-7">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <service.icon size={24} />
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight text-secondary">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-[78px] text-sm leading-7 text-text">
                    {service.description}
                  </p>

                  <Link href="/services" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition group-hover:gap-3">
                    Learn more <ArrowRight size={17} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="overflow-hidden bg-[#F0EDE7] px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative pb-7 pr-7"
          >
            <div className="absolute bottom-0 right-0 h-2/3 w-2/3 rounded-[2rem] bg-primary/20" />

            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-secondary/10">
              <Image
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85"
                alt="Team working together on business technology"
                width={1200}
                height={900}
                unoptimized
                className="h-[480px] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-1 left-5 rounded-2xl bg-primary p-6 text-white shadow-xl md:left-10">
              <ShieldCheck size={30} />
              <p className="mt-3 text-lg font-semibold">Clarity in every step</p>
              <p className="mt-1 text-sm text-white/80">A practical approach to compliance</p>
            </div>
          </motion.div>

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              A smarter approach
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-secondary md:text-5xl">
              Less complexity.
              <span className="block text-primary">More clarity.</span>
            </h2>

            <p className="mt-6 leading-8 text-text">
              Compliance can feel complicated. The right processes and
              support can make it easier to understand what needs to be
              done and how to manage it.
            </p>

            <div className="mt-9 space-y-7">
              {[
                {
                  icon: SearchCheck,
                  title: "Understand your customers",
                  description: "Create a more structured approach to customer identification and due diligence.",
                },
                {
                  icon: ChartNoAxesCombined,
                  title: "Identify potential risks",
                  description: "Bring relevant risk information together to support informed decisions.",
                },
                {
                  icon: ClipboardCheck,
                  title: "Keep processes organised",
                  description: "Make it easier to manage documentation, records and ongoing compliance tasks.",
                },
              ].map((feature) => (
                <div key={feature.title} className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                    <feature.icon size={23} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-text">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden bg-secondary px-6 py-24 text-white md:px-10 md:py-32">
        <div className="absolute -right-48 top-0 h-96 w-96 rounded-full bg-primary/20 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F0B5A8]">
              <span className="h-2 w-2 rounded-full bg-primary" />
              How we work
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              A clearer path to
              <span className="block text-[#E78A73]">compliance confidence.</span>
            </h2>

            <p className="mt-5 leading-8 text-white/65">
              A straightforward approach designed to help you move from
              understanding your obligations to managing them with greater clarity.
            </p>
          </div>

          <div className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-7 hidden border-t border-dashed border-primary/50 lg:block" />

            {process.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-primary/60 bg-secondary text-lg font-bold text-[#E78A73]">
                  {item.number}
                </div>

                <h3 className="mt-7 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-background px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Who we support
            </div>

            <h2 className="text-4xl font-semibold tracking-tight text-secondary md:text-5xl">
              Compliance support for
              <span className="block text-primary">your industry.</span>
            </h2>

            <p className="mt-5 leading-8 text-text">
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
                className="group overflow-hidden rounded-2xl border border-secondary/10 bg-white transition hover:-translate-y-2 hover:shadow-xl hover:shadow-secondary/5"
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

                  <div className="absolute inset-0 bg-gradient-to-t from-[#213555]/50 to-transparent" />

                  <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary">
                    <industry.icon size={22} />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-secondary">{industry.title}</h3>
                  <p className="mt-3 min-h-[70px] text-sm leading-7 text-text">
                    {industry.description}
                  </p>

                  <Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Find out more <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="bg-[#F0EDE7] px-6 py-24 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Technology and support
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-secondary md:text-5xl">
              Bring your compliance
              <span className="block text-primary">processes together.</span>
            </h2>

            <p className="mt-6 leading-8 text-text">
              Combine practical compliance guidance with organised
              workflows to make your day-to-day processes easier to manage.
            </p>

            
             <Link
                href="/contact"
                className="mt-8 group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-hover"
              >
                Discuss your requirements
                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-secondary p-5 shadow-2xl shadow-secondary/15 md:p-8">
            <div className="rounded-2xl border border-secondary/10 bg-white p-6 text-secondary md:p-8">

              <div className="flex items-center justify-between border-b border-secondary/10 pb-5">
                <div>
                  <p className="text-sm font-semibold">Compliance workspace</p>
                  <p className="mt-1 text-xs text-text">Illustrative interface concept</p>
                </div>

                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <Workflow size={22} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-background p-4">
                  <Eye className="text-primary" size={21} />
                  <p className="mt-4 text-2xl font-semibold">01</p>
                  <p className="mt-1 text-xs text-text">Customer review</p>
                </div>

                <div className="rounded-xl bg-background p-4">
                  <ClipboardCheck className="text-primary" size={21} />
                  <p className="mt-4 text-2xl font-semibold">02</p>
                  <p className="mt-1 text-xs text-text">Task management</p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-secondary/10 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">Workflow overview</p>
                  <span className="text-xs text-primary">Example</span>
                </div>

                {[
                  "Customer verification",
                  "Risk review",
                  "Record management",
                ].map((task, index) => (
                  <div key={task} className="mt-4 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <CheckCircle2 size={17} />
                    </div>

                    <span className="text-sm text-text">{task}</span>
                    <span className="ml-auto text-xs text-text">0{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Frequently asked questions
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-secondary md:text-5xl">
              Got questions?
              <span className="block text-primary">We&apos;ve got answers.</span>
            </h2>

            <p className="mt-6 leading-8 text-text">
              Find answers to common questions about AML/CTF compliance
              and the support available.
            </p>
       <Link
              href="/services"
              className="mt-8 inline-flex items-center gap-3 bg-pri border-primary pb-2 text-sm font-semibold text-primary transition-all hover:gap-5"
            >
              Ask us a question
              <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-secondary/10 bg-white transition hover:border-primary/30"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
                  aria-expanded={activeFaq === index}
                >
                  <span className="font-semibold text-secondary">{faq.question}</span>

                  <motion.span
                    animate={{ rotate: activeFaq === index ? 180 : 0 }}
                    className="shrink-0 text-primary"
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
                      <p className="px-6 pb-6 text-sm leading-7 text-text">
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
      <CTA />
    </main>
  );
}
