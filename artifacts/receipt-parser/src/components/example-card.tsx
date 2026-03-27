import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ExampleCardProps {
  category: string;
  prompt: string;
  onClick: () => void;
  className?: string;
}

export function ExampleCard({ category, prompt, onClick, className }: ExampleCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex flex-col text-left text-sm",
        "p-4 rounded-xl transition-all duration-200",
        "bg-white border border-gray-100 shadow-sm shadow-black/[0.02]",
        "hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 hover:-translate-y-0.5",
        "focus:outline-none focus:ring-2 focus:ring-primary/20",
        className
      )}
    >
      <span className="font-semibold text-gray-900 mb-1.5">{category}</span>
      <span className="text-muted-foreground leading-relaxed line-clamp-2">
        "{prompt}"
      </span>
    </button>
  );
}
