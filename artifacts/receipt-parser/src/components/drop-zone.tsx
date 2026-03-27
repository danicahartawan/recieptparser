import { useRef, useState, useCallback } from "react";
import { Upload, FileText, X, ImageIcon } from "lucide-react";

interface DropZoneProps {
  onFile: (file: File) => void;
  disabled?: boolean;
}

const ACCEPTED_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/gif",
  "image/tiff",
];

const ACCEPTED_EXTENSIONS = ".pdf,.png,.jpg,.jpeg,.webp,.gif,.tiff,.tif";

function isAccepted(file: File): boolean {
  return ACCEPTED_TYPES.includes(file.type) || file.name.match(/\.(pdf|png|jpe?g|webp|gif|tiff?)$/i) !== null;
}

export function DropZone({ onFile, disabled }: DropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragError, setDragError] = useState<string | null>(null);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    setIsDragging(true);
    setDragError(null);
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    e.dataTransfer.dropEffect = "copy";
  }, [disabled]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (disabled) return;

    const files = Array.from(e.dataTransfer.files);
    if (files.length === 0) return;

    const file = files[0];
    if (!isAccepted(file)) {
      setDragError("Unsupported file type. Please upload a PDF or image.");
      return;
    }

    setDragError(null);
    onFile(file);
  }, [disabled, onFile]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onFile(file);
    if (inputRef.current) inputRef.current.value = "";
  }, [onFile]);

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={() => !disabled && inputRef.current?.click()}
      className={`
        relative flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed 
        transition-all duration-200 cursor-pointer select-none
        min-h-[180px] p-8 text-center
        ${disabled ? "opacity-60 cursor-not-allowed border-gray-200 bg-gray-50" : ""}
        ${!disabled && isDragging
          ? "border-primary bg-primary/5 scale-[1.01]"
          : !disabled
          ? "border-gray-200 hover:border-primary/50 hover:bg-gray-50/60 bg-white"
          : ""
        }
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_EXTENSIONS}
        className="sr-only"
        onChange={handleInputChange}
        disabled={disabled}
      />

      <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
        isDragging ? "bg-primary/15 text-primary" : "bg-gray-100 text-gray-400"
      }`}>
        {isDragging ? (
          <FileText className="w-6 h-6" />
        ) : (
          <Upload className="w-6 h-6" />
        )}
      </div>

      <div>
        <p className="font-semibold text-gray-700 text-sm">
          {isDragging ? "Drop your receipt here" : "Drag & drop your receipt"}
        </p>
        <p className="text-xs text-gray-400 mt-1">
          PDF, PNG, JPG, WEBP supported · or{" "}
          <span className="text-primary font-medium underline underline-offset-2">click to browse</span>
        </p>
      </div>

      <div className="flex items-center gap-2 text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <FileText className="w-3.5 h-3.5" /> PDF
        </span>
        <span className="text-gray-200">|</span>
        <span className="flex items-center gap-1">
          <ImageIcon className="w-3.5 h-3.5" /> Images
        </span>
      </div>

      {dragError && (
        <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-red-500 font-medium">
          {dragError}
        </p>
      )}
    </div>
  );
}

interface SelectedFilePreviewProps {
  file: File;
  onRemove: () => void;
  disabled?: boolean;
}

export function SelectedFilePreview({ file, onRemove, disabled }: SelectedFilePreviewProps) {
  const isPdf = file.type === "application/pdf" || file.name.endsWith(".pdf");
  const sizeMb = (file.size / 1024 / 1024).toFixed(2);

  return (
    <div className="flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-xl px-4 py-3">
      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
        {isPdf ? (
          <FileText className="w-5 h-5 text-primary" />
        ) : (
          <ImageIcon className="w-5 h-5 text-primary" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">{file.name}</p>
        <p className="text-xs text-gray-400">{sizeMb} MB</p>
      </div>
      {!disabled && (
        <button
          onClick={onRemove}
          className="p-1.5 rounded-md hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
          aria-label="Remove file"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
