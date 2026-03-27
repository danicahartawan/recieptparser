import { useState, useRef, useEffect } from "react";
import { ArrowUp, Loader2, FileText, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/logo";
import { ExampleCard } from "@/components/example-card";
import { ReceiptResult } from "@/components/receipt-result";
import { useReceiptParser } from "@/hooks/use-receipt";

const EXAMPLES = [
  {
    category: "Restaurant Receipt",
    prompt: "Parse my dinner receipt from Nobu — salmon, wagyu, and 2 cocktails with a $35 tip.",
  },
  {
    category: "Grocery Receipt",
    prompt: "Extract all items from my Whole Foods grocery run this weekend. Total was around $140.",
  },
  {
    category: "Business Expense",
    prompt: "Itemize my hotel and conference receipts for reimbursement, highlight the tax amount.",
  },
];

export default function Home() {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { mutate: parseReceipt, isPending, data: result, error, reset: resetMutation } = useReceiptParser();

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.max(120, textareaRef.current.scrollHeight)}px`;
    }
  }, [text]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!text.trim() || isPending) return;
    
    parseReceipt({ data: { text: text.trim() } });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleReset = () => {
    setText("");
    resetMutation();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => textareaRef.current?.focus(), 100);
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] flex flex-col font-sans">
      {/* Header */}
      <header className="w-full px-6 py-4 flex items-center justify-between bg-white border-b border-gray-100 sticky top-0 z-10">
        <Logo />
        <a 
          href="https://llamaindex.ai" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-md hover:bg-gray-50"
        >
          How It Works
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-20 flex flex-col">
        
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            LlamaIndex Demo
          </h1>
          <p className="text-lg text-gray-500 font-medium">
            AI receipt parser powered by LlamaIndex
          </p>
        </div>

        {/* Main Input Area (Hide when results are showing) */}
        <AnimatePresence mode="wait">
          {!result && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
              transition={{ duration: 0.3 }}
              className="bg-card border border-card-border rounded-2xl p-6 md:p-8 shadow-sm"
            >
              {/* Examples Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {EXAMPLES.map((ex, i) => (
                  <ExampleCard
                    key={i}
                    category={ex.category}
                    prompt={ex.prompt}
                    onClick={() => {
                      setText(ex.prompt);
                      textareaRef.current?.focus();
                    }}
                  />
                ))}
              </div>

              {/* Text Input */}
              <form 
                onSubmit={handleSubmit}
                className={`relative rounded-xl border-2 transition-all duration-200 bg-white ${
                  isPending 
                    ? 'border-gray-200 bg-gray-50/50' 
                    : text.length > 0 
                      ? 'border-primary/40 ring-4 ring-primary/5' 
                      : 'border-gray-200 hover:border-gray-300 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10'
                }`}
              >
                <textarea
                  ref={textareaRef}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isPending}
                  placeholder="Paste your receipt text or describe it here..."
                  className="w-full resize-none outline-none text-gray-800 placeholder-gray-400 bg-transparent min-h-[140px] p-5 pb-16 disabled:opacity-60"
                />
                
                {/* Submit Button */}
                <div className="absolute right-4 bottom-4">
                  <button
                    type="submit"
                    disabled={!text.trim() || isPending}
                    className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#e879f9] to-[#f97316] flex items-center justify-center text-white shadow-md shadow-fuchsia-500/25 hover:shadow-lg hover:shadow-fuchsia-500/40 transition-all hover:-translate-y-0.5 active:translate-y-0 active:shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-md"
                  >
                    {isPending ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <ArrowUp className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </form>

              {/* Error State */}
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 p-4 rounded-lg bg-red-50 text-red-600 text-sm border border-red-100 flex items-start gap-3"
                >
                  <div className="mt-0.5">
                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  </div>
                  <div>
                    <span className="font-semibold block mb-0.5">Failed to parse receipt</span>
                    {error.message || "An unexpected error occurred. Please try again."}
                  </div>
                </motion.div>
              )}

              {/* Loading indicator text */}
              {isPending && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="mt-6 flex flex-col items-center justify-center text-gray-400 gap-3"
                >
                  <FileText className="w-6 h-6 animate-pulse" />
                  <p className="text-sm font-medium">LlamaIndex is parsing your receipt...</p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Area */}
        <AnimatePresence>
          {result && (
            <ReceiptResult data={result} onReset={handleReset} />
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}
