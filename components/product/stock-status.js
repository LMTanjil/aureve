// Square marker + label. Filled ink: in stock; muted: low; hollow: out.
const MARKER = {
  in: "bg-ink",
  low: "bg-ink-muted",
  out: "border border-ink-subtle",
};

export function StockStatus({ state, label, className = "" }) {
  return (
    <p data-stock={state} className={`flex items-center gap-2 ${state === "out" ? "text-ink-muted" : ""} ${className}`}>
      <span aria-hidden="true" className={`size-1.5 shrink-0 ${MARKER[state]}`} />
      {label}
    </p>
  );
}
