
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Search,
  FileCheck,
  ClipboardCheck,
  FolderCheck,
  Users,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "Customer Due Diligence",
    href: "/services/customer-due-diligence",
    icon: ShieldCheck,
  },
  {
    title: "Screening & Verification",
    href: "/services/screening-verification",
    icon: Search,
  },
  {
    title: "Risk Assessment",
    href: "/services/risk-assessment",
    icon: FileCheck,
  },
  {
    title: "AML/CTF Programs",
    href: "/services/aml-ctf-programs",
    icon: ClipboardCheck,
  },
  {
    title: "Reporting & Record Keeping",
    href: "/services/reporting-record-keeping",
    icon: FolderCheck,
  },
  {
    title: "Managed Compliance",
    href: "/services/managed-compliance",
    icon: Users,
  },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-6 lg:px-10">

        {/* LOGO */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >

          <div className="leading-tight">
            <span className="block text-xl font-bold tracking-tight text-slate-900">
              AML<span className="text-blue-600">SoftServe</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[2px] text-slate-500">
              Compliance Solutions
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-8 lg:flex">

          <Link
            href="/"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-600"
          >
            About Us
          </Link>

          {/* SERVICES DROPDOWN */}
          <div className="group relative py-7">
            <Link
              href="/services"
              className="flex items-center gap-1.5 text-sm font-medium text-slate-700 transition hover:text-blue-600"
            >
              Services
              <ChevronDown
                size={15}
                className="transition-transform duration-200 group-hover:rotate-180"
              />
            </Link>

            <div className="invisible absolute left-0 top-[70px] w-[340px] translate-y-2 rounded-2xl border border-slate-100 bg-white p-3 opacity-0 shadow-[0_15px_50px_rgba(15,23,42,0.12)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

              <div className="mb-2 px-3 py-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Our Services
                </p>
              </div>

              {(services ?? []).map((service) => {
                const Icon = service.icon;

                return (
                  <Link
                    key={service.title}
                    href={service.href}
                    className="group/item flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-blue-50"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition group-hover/item:bg-blue-600 group-hover/item:text-white">
                      <Icon size={18} />
                    </div>

                    <span className="text-sm font-medium text-slate-700 transition group-hover/item:text-blue-600">
                      {service.title}
                    </span>
                  </Link>
                );
              })}

            </div>
          </div>

          <Link
            href="/contact"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-600"
          >
            Contact
          </Link>
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Get in Touch
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-800 transition hover:bg-slate-50 lg:hidden"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 lg:hidden ${
          mobileMenuOpen
            ? "max-h-[750px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col px-6 py-5">

          <Link
            href="/"
            onClick={closeMenu}
            className="border-b border-slate-100 py-4 text-sm font-medium text-slate-700"
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={closeMenu}
            className="border-b border-slate-100 py-4 text-sm font-medium text-slate-700"
          >
            About Us
          </Link>

          {/* MOBILE SERVICES */}
          <div className="border-b border-slate-100">
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
              className="flex w-full items-center justify-between py-4 text-sm font-medium text-slate-700"
            >
              Services
              <ChevronDown
                size={17}
                className={`transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ${
                servicesOpen
                  ? "grid-rows-[1fr] pb-3 opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                {(services ?? []).map((service) => {
                  const Icon = service.icon;

                  return (
                    <Link
                      key={service.title}
                      href={service.href}
                      onClick={closeMenu}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Icon size={17} />
                      {service.title}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <Link
            href="/contact"
            onClick={closeMenu}
            className="border-b border-slate-100 py-4 text-sm font-medium text-slate-700"
          >
            Contact
          </Link>

          <Link
            href="/contact"
            onClick={closeMenu}
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Get in Touch
            <ArrowUpRight size={16} />
          </Link>

        </nav>
      </div>
    </header>
  );
}
