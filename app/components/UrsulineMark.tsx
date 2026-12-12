export function UrsulineMark({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center bg-[var(--site-navy)] font-serif font-bold text-white ${className}`}
    >
      UA
    </span>
  );
}
