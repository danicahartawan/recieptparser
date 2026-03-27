import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check } from "lucide-react";

interface ReimbursementEmailPanelProps {
  email: string;
}

export function ReimbursementEmailPanel({ email }: ReimbursementEmailPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const lines = email.split("\n");
  const subjectLine = lines.find((l) => l.toLowerCase().startsWith("subject:"));
  const bodyLines = subjectLine
    ? lines.filter((l) => l !== subjectLine)
    : lines;
  const bodyText = bodyLines.join("\n").replace(/^\n+/, "");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.15 }}
      className="w-full max-w-2xl mx-auto mt-6"
    >
      <div className="bg-white rounded-2xl shadow-xl shadow-black/5 border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-fuchsia-50 to-orange-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e879f9] to-[#f97316] flex items-center justify-center">
              <Mail className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-sm">Reimbursement Request Email</h3>
              <p className="text-xs text-gray-500">Ready to copy and send</p>
            </div>
          </div>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
              copied
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-600 hover:bg-primary/10 hover:text-primary"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        <div className="p-6">
          {subjectLine && (
            <div className="mb-4 pb-4 border-b border-gray-100">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 block mb-1">Subject</span>
              <p className="text-sm font-medium text-gray-800">
                {subjectLine.replace(/^subject:\s*/i, "")}
              </p>
            </div>
          )}
          <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap font-mono bg-gray-50 rounded-xl p-4 max-h-80 overflow-y-auto">
            {bodyText}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
