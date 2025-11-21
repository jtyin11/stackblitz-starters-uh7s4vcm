"use client";

import React, { useState } from "react";

export default function StratViewLanding() {
  // 1 = Home, 2 = Strategy, 3 = Services, 4 = Approach
  const [variant, setVariant] = useState(1);

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans">
      {/* Header */}
      <header className="max-w-6xl mx-auto flex items-center justify-between py-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3">
            {/* Logo icon: ascending bars */}
            <div className="flex items-end gap-1">
              <span className="h-6 w-2.5 rounded-full bg-[#2563EB]" />
              <span className="h-8 w-2.5 rounded-full bg-[#4F46E5]" />
              <span className="h-10 w-2.5 rounded-full bg-[#10B981]" />
            </div>
            {/* Logo text */}
            <div>
              <div className="text-2xl font-semibold tracking-tight">StratView</div>
              <div className="text-xs md:text-sm uppercase tracking-[0.3em] text-slate-500">
                Consulting LLC
              </div>
            </div>
          </div>
        </div>
        <div className="text-sm md:text-lg font-medium text-slate-700 whitespace-nowrap text-right">
          Insightful Growth Solutions
        </div>
      </header>

      {/* Divider */}
      <div className="border-b border-slate-200 w-full mb-4" />

      {/* Nav row */}
      <nav className="max-w-6xl mx-auto flex items-center justify-between mb-4">
        <span className="text-slate-600 text-sm">View page</span>
        <div className="flex gap-2 text-sm">
          <NavButton label="Home" active={variant === 1} onClick={() => setVariant(1)} />
          <NavButton label="Strategy" active={variant === 2} onClick={() => setVariant(2)} />
          <NavButton label="Services" active={variant === 3} onClick={() => setVariant(3)} />
          <NavButton label="Approach" active={variant === 4} onClick={() => setVariant(4)} />
        </div>
      </nav>

      <div className="border-b border-slate-200 w-full mb-8" />

      {/* Page content */}
      <main className="max-w-6xl mx-auto mt-6">
        {variant === 1 && <LandingHero />}   {/* Home */}
        {variant === 2 && <VariantOne />}    {/* Strategy */}
        {variant === 3 && <VariantTwo />}    {/* Services */}
        {variant === 4 && <VariantThree />}  {/* Approach */}
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-12 py-8 text-sm text-slate-500">
        © StratView Consulting LLC — AI-enabled IT strategy for mid-market manufacturing & distribution
      </footer>
    </div>
  );
}

/* ---------- Shared nav button ---------- */

function NavButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full border text-sm transition-colors ${
        active
          ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
      }`}
    >
      {label}
    </button>
  );
}

/* ---------- PAGE 1: Home (new main landing hero) ---------- */

function LandingHero() {
  return (
    <section className="bg-white rounded-2xl shadow p-8 md:p-10">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left: messaging & CTA */}
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-slate-500 uppercase mb-3">
            AI-DRIVEN CIO LEADERSHIP
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">
            AI-Driven IT
            <br />
            Strategy & Consulting
          </h1>
          <p className="mt-4 text-slate-600 text-base md:text-lg">
            Helping mid-market manufacturers and distributors modernize ERP, automate operations,
            and embed agentic AI into how the business runs every day.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <button className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold shadow-sm">
              Get Started
            </button>
            <button className="px-6 py-3 rounded-lg border border-slate-200 text-slate-800 bg-white">
              View Services
            </button>
          </div>

          <div className="mt-6 text-xs text-slate-500">
            Fractional CIO • ERP & application strategy • AI automation & agent design
          </div>
        </div>

        {/* Right: visual / chart-like graphic */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-sky-50 via-indigo-50 to-teal-50 flex items-center justify-center">
            <div className="flex items-end gap-3">
              <span className="h-20 w-6 rounded-2xl bg-[#2563EB]" />
              <span className="h-28 w-6 rounded-2xl bg-[#4F46E5]" />
              <span className="h-36 w-6 rounded-2xl bg-[#10B981]" />
            </div>
            <div className="absolute -top-3 -right-3 text-[10px] bg-white/80 border border-slate-200 rounded-full px-3 py-1 text-slate-600">
              Predictable outcomes, not hype
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- PAGE 2: Strategy (original VariantOne) ---------- */

function VariantOne() {
  return (
    <section className="bg-white rounded-2xl shadow p-8">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight">
            CIO-caliber strategy. AI-first execution.
          </h1>
          <p className="mt-4 text-slate-600">
            StratView helps mid-market manufacturers and distributors modernize ERP, accelerate
            automation, and embed agentic AI to deliver predictable business outcomes.
          </p>

          <div className="mt-6 flex gap-4">
            <a className="px-6 py-3 rounded-md bg-indigo-600 text-white font-semibold">
              Get a Free Strategy Snapshot
            </a>
            <a className="px-6 py-3 rounded-md border">View Services</a>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-slate-600">
            <li>Fractional CIO &amp; IT leadership</li>
            <li>ERP selection &amp; implementation</li>
            <li>AI automation &amp; agent design</li>
            <li>Roadmaps &amp; vendor negotiations</li>
          </ul>
        </div>

        <div className="bg-slate-100 p-6 rounded-lg">
          <div className="text-sm text-slate-500">Client wins</div>
          <div className="mt-4 grid gap-4">
            <Card title="$3M annual cost reduction" subtitle="ERP consolidation & licensing" />
            <Card title="6 month go-live" subtitle="Incremental delivery approach" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- PAGE 3: Services (original VariantTwo) ---------- */

function VariantTwo() {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white rounded-2xl p-10 shadow-sm">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold">Modern IT leadership that ships value</h2>
        <p className="mt-3 text-slate-600">
          Virtual or fractional CIO services designed for mid-market manufacturers and distributors
          who want fast ROI without the overhead.
        </p>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Feature title="Strategy & Roadmaps" desc="Align IT investments to business outcomes" />
          <Feature title="AI & Automation" desc="Build agentic workflows for operational lift" />
          <Feature title="Implementation" desc="ERP, integration, data & change management" />
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <a className="px-6 py-3 rounded-md bg-white border">Request Proposal</a>
          <a className="px-6 py-3 rounded-md">Book a 20-min intro</a>
        </div>
      </div>
    </section>
  );
}

/* ---------- PAGE 4: Approach (original VariantThree) ---------- */

function VariantThree() {
  return (
    <section className="bg-white rounded-2xl shadow p-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2">
          <h3 className="text-2xl font-bold">
            AI-first consulting, engineered for mid-market
          </h3>
          <p className="mt-4 text-slate-600">
            We combine CIO experience with practical AI agent design to reduce manual work,
            improve forecasting, and speed digital initiatives.
          </p>

          <ol className="mt-4 list-decimal pl-6 text-slate-700">
            <li>Assess — Technical &amp; business discovery</li>
            <li>Prioritize — Value-driven roadmap</li>
            <li>Deliver — Incremental, measurable outcomes</li>
          </ol>

          <div className="mt-6">
            <a className="px-6 py-3 rounded-md bg-indigo-600 text-white">
              Start with an Assessment
            </a>
          </div>
        </div>

        <div className="md:w-1/2 bg-slate-50 p-6 rounded-lg">
          <div className="text-sm text-slate-500">What you'll get</div>
          <ul className="mt-4 space-y-3">
            <li className="font-medium">A 90-day AI-acceleration plan</li>
            <li className="font-medium">ERP fit-gap and cost model</li>
            <li className="font-medium">Vendor negotiation playbook</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Shared small components ---------- */

function Card({ title, subtitle }) {
  return (
    <div className="p-4 bg-white rounded-md border">
      <div className="text-sm text-slate-500">{subtitle}</div>
      <div className="font-semibold mt-2">{title}</div>
    </div>
  );
}

function Feature({ title, desc }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-slate-600 mt-2">{desc}</div>
    </div>
  );
}
