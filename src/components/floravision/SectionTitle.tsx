export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-fit px-4 py-1" aria-hidden="true">
      <span className="pointer-events-none absolute left-0 top-0 h-3.5 w-3.5 rounded-tl-[6px] border-l border-t border-accent/85" />
      <span className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 rounded-br-[6px] border-b border-r border-accent/85" />
      <span className="block text-center font-display text-[1.95rem] font-medium text-foreground sm:text-[2.2rem]">
        {children}
      </span>
    </div>
  );
}
