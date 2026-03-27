export function Logo() {
  return (
    <div className="flex items-center gap-2.5 select-none cursor-pointer">
      <img
        src={`${import.meta.env.BASE_URL}llama-logo.jpeg`}
        alt="LlamaIndex logo"
        className="w-8 h-8 rounded-xl object-cover"
      />
      <span className="font-display font-bold text-lg text-foreground tracking-tight">
        LlamaIndex
      </span>
    </div>
  );
}
