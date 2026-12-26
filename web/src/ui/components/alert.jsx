export function Alert({ title, children, onClose }) {
  return (
    <div role="alert"
      className="fixed right-4 top-16 z-20 flex w-[calc(100%-2rem)] max-w-sm gap-3 rounded-2xl border border-amber-900 bg-amber-950 px-4 py-3 text-xs text-amber-50 shadow-lg">
      <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01" />
      </svg>
      <div className="min-w-0 flex-1">
        <p className="font-medium">{title}</p>
        <p className="text-amber-50/80">{children}</p>
      </div>
      <button type="button" aria-label="Dismiss" onClick={onClose} className="cursor-pointer self-start text-amber-50/70 hover:text-amber-50">✕</button>
    </div>
  );
}
