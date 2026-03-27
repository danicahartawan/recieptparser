import { Sparkles } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2.5 select-none cursor-pointer">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#e879f9] to-[#f97316] flex items-center justify-center shadow-inner shadow-white/20">
        <Sparkles className="w-4 h-4 text-white fill-white/20" />
      </div>
      <span className="font-display font-bold text-lg text-foreground tracking-tight">
        LlamaIndex
      </span>
    </div>
  );
}
