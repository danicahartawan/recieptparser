import { Link } from "wouter";
import { Upload, Sparkles, Mail, ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";

const STEPS = [
  {
    number: 1,
    icon: Upload,
    headline: "Drag, drop, or paste your receipt",
    description:
      "Upload a receipt image or paste raw receipt text directly into the input box. The tool accepts any format — restaurant bills, grocery receipts, hotel folios, or business expense documents.",
  },
  {
    number: 2,
    icon: Sparkles,
    headline: "LlamaIndex parses it with AI",
    description:
      "LlamaIndex processes your receipt using a structured extraction pipeline. It identifies every line item, amount, tax, tip, and total — returning clean, structured data in seconds.",
  },
  {
    number: 3,
    icon: Mail,
    headline: "A reimbursement email is generated automatically",
    description:
      "The extracted data is turned into a ready-to-send expense reimbursement email. Just review, copy, and send — no manual formatting required.",
  },
];

export default function Tutorial() {
  return (
    <div className="min-h-screen bg-[#fafbfc] flex flex-col font-sans">
      {/* Header */}
      <header className="w-full px-6 py-4 flex items-center justify-between bg-white border-b border-gray-100 sticky top-0 z-10">
        <Link href="/">
          <Logo />
        </Link>
        <Link
          href="/tutorial"
          className="text-sm font-medium text-primary transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-gray-50"
        >
          How It Works
        </Link>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-16 md:py-24 flex flex-col">
        {/* Hero */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-fuchsia-100 to-orange-100 text-fuchsia-700 mb-4 tracking-wide uppercase">
            How It Works
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-5 tracking-tight">
            From receipt to reimbursement
            <br />
            <span className="bg-gradient-to-r from-[#e879f9] to-[#f97316] bg-clip-text text-transparent">
              in seconds
            </span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
            The LlamaIndex Receipt Parser uses AI to extract structured data from any receipt and instantly draft a reimbursement email — so you spend less time on expenses.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-6 mb-16">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="flex gap-6 bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm"
              >
                {/* Icon + connector */}
                <div className="flex flex-col items-center gap-3 shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#e879f9] to-[#f97316] flex items-center justify-center shadow-md shadow-fuchsia-200/60">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  {index < STEPS.length - 1 && (
                    <div className="w-px flex-1 bg-gradient-to-b from-fuchsia-200 to-orange-200 min-h-[24px]" />
                  )}
                </div>

                {/* Content */}
                <div className="pt-2">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1.5">
                    Step {step.number}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    {step.headline}
                  </h2>
                  <p className="text-gray-500 leading-relaxed text-[15px]">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/">
            <button className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-br from-[#e879f9] to-[#f97316] text-white font-semibold text-[15px] shadow-md shadow-fuchsia-500/25 hover:shadow-lg hover:shadow-fuchsia-500/40 transition-all hover:-translate-y-0.5 active:translate-y-0 active:shadow-md">
              Try it now
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}
