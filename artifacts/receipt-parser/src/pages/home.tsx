import { useState, useRef, useEffect, useCallback } from "react";
import { ArrowUp, Loader2, FileText, ExternalLink, Upload } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/logo";
import { ExampleCard } from "@/components/example-card";
import { ReceiptResult } from "@/components/receipt-result";
import { DropZone, SelectedFilePreview } from "@/components/drop-zone";
import { useReceiptParser, useReceiptUploader } from "@/hooks/use-receipt";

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

type Tab = "upload" | "text";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("upload");
  const [text, setText] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const {
    mutate: parseText,
    isPending: isTextPending,
    data: textResult,
    error: textError,
    reset: resetText,
  } = useReceiptParser();

  const {
    mutate: uploadFile,
    isPending: isFilePending,
    data: fileResult,
    error: fileError,
    reset: resetFile,
  } = useReceiptUploader();

  const isPending = isTextPending || isFilePending;
  const result = textResult || fileResult;
  const error = textError || fileError;

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.max(120, textareaRef.current.scrollHeight)}px`;
    }
  }, [text]);

  const handleTextSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!text.trim() || isPending) return;
    parseText({ data: { text: text.trim() } });
  };

  const handleFileUpload = useCallback(() => {
    if (!selectedFile || isPending) return;
    uploadFile({ data: { file: selectedFile } });
  }, [selectedFile, isPending, uploadFile]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleTextSubmit();
    }
  };

  const handleReset = () => {
    setText("");
    setSelectedFile(null);
    resetText();
    resetFile();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      if (activeTab === "text") textareaRef.current?.focus();
    }, 100);
  };

  const handleFileSelected = useCallback((file: File) => {
    setSelectedFile(file);
    resetFile();
    resetText();
  }, [resetFile, resetText]);

  const handleTabSwitch = (tab: Tab) => {
    setActiveTab(tab);
    resetText();
    resetFile();
    setSelectedFile(null);
    setText("");
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] flex flex-col font-sans">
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
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            LlamaIndex Demo
          </h1>
          <p className="text-lg text-gray-500 font-medium">
            AI receipt parser powered by LlamaIndex
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!result && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
              transition={{ duration: 0.3 }}
              className="bg-card border border-card-border rounded-2xl p-6 md:p-8 shadow-sm"
            >
              {/* Tab Switcher */}
              <div className="flex gap-1 p-1 bg-gray-100 rounded-xl mb-6 w-fit mx-auto">
                <button
                  onClick={() => handleTabSwitch("upload")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === "upload"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Upload className="w-4 h-4" />
                  Upload File
                </button>
                <button
                  onClick={() => handleTabSwitch("text")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === "text"
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Paste Text
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === "upload" ? (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.15 }}
                  >
                    <DropZone onFile={handleFileSelected} disabled={isPending} />

                    {selectedFile && (
                      <div className="mt-4 space-y-4">
                        <SelectedFilePreview
                          file={selectedFile}
                          onRemove={() => setSelectedFile(null)}
                          disabled={isPending}
                        />
                        <button
                          onClick={handleFileUpload}
                          disabled={isPending}
                          className="w-full h-11 rounded-xl bg-gradient-to-br from-[#e879f9] to-[#f97316] flex items-center justify-center gap-2 text-white font-medium shadow-md shadow-fuchsia-500/25 hover:shadow-lg hover:shadow-fuchsia-500/40 transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                          {isPending ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Parsing receipt...
                            </>
                          ) : (
                            <>
                              <Upload className="w-4 h-4" />
                              Parse Receipt
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {isPending && !selectedFile && (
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
                ) : (
                  <motion.div
                    key="text"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.15 }}
                  >
                    {/* Examples Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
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

                    <form
                      onSubmit={handleTextSubmit}
                      className={`relative rounded-xl border-2 transition-all duration-200 bg-white ${
                        isPending
                          ? "border-gray-200 bg-gray-50/50"
                          : text.length > 0
                          ? "border-primary/40 ring-4 ring-primary/5"
                          : "border-gray-200 hover:border-gray-300 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10"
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

              {/* Error State */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 p-4 rounded-lg bg-red-50 text-red-600 text-sm border border-red-100 flex items-start gap-3"
                >
                  <div className="mt-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="12" y1="8" x2="12" y2="12"/>
                      <line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>
                  </div>
                  <div>
                    <span className="font-semibold block mb-0.5">Failed to parse receipt</span>
                    {error.message || "An unexpected error occurred. Please try again."}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {result && (
            <ReceiptResult data={result} onReset={handleReset} />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
