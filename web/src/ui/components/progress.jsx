export function Progress({ done, total, label }) {
  const percent = Math.round((done / total) * 100);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="flex min-w-0 items-center gap-2">
          <span className="size-3.5 shrink-0 animate-spin rounded-full border-2 border-accent border-t-transparent" aria-hidden="true" />
          <span className="truncate text-muted">{label}</span>
        </span>
        <span className="shrink-0 tabular-nums">{done} of {total} · {percent}%</span>
      </div>
      <div role="progressbar" aria-label="Test run" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}
        className="h-0.5 overflow-hidden rounded-full bg-border">
        <div className="h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
