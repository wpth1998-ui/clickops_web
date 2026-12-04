export type WorkflowRow = {
  index: string;
  title: string;
  note: string;
};

/**
 * A wireframe drawn in code. Bars are structure, not data.
 * Do not put names, counts, or quotes in `rows`.
 */
export function WorkflowFrame({
  label,
  rows,
  className = '',
  draw = false,
}: {
  label: string;
  rows: readonly WorkflowRow[];
  className?: string;
  /** Draw the frame stroke once. Used by the homepage hero. */
  draw?: boolean;
}) {
  return (
    <div className={`frame ${draw ? 'hero-stroke-frame' : ''} ${className}`}>
      {draw ? (
        <svg className="hero-stroke pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <rect x="0.5" y="0.5" width="99%" height="99%" rx="12" pathLength="1" />
        </svg>
      ) : null}
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <p className="type-mono">{label}</p>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-surface-secondary ring-1 ring-line" />
          <span className="h-2 w-2 rounded-full bg-surface-secondary ring-1 ring-line" />
          <span className="h-2 w-2 rounded-full bg-brand-blue" />
        </span>
      </div>
      <ol>
        {rows.map((row) => (
          <li
            key={row.index}
            className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3 border-b border-line px-4 py-4 last:border-b-0"
          >
            <span className="type-mono pt-0.5">{row.index}</span>
            <span>
              <span className="block text-[0.95rem] font-semibold tracking-[-0.02em] text-text-primary">
                {row.title}
              </span>
              <span className="type-body mt-1 block">{row.note}</span>
              <span className="hero-bar mt-3 block h-1.5 w-[78%] bg-surface-secondary" aria-hidden="true" />
              <span className="hero-bar hero-bar-late mt-1.5 block h-1.5 w-[46%] bg-surface-secondary" aria-hidden="true" />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
