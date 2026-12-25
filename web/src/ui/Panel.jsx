export function Panel({ id, step, title, badge, children }) {
  return (
    <section id={id} className="flex min-w-0 flex-col scroll-mt-20 rounded-2xl border border-border bg-surface p-5">
      <h2 className="mb-4 flex items-center gap-3 font-semibold">
        <span className="grid size-7 place-items-center rounded-full bg-accent text-sm text-accent-foreground">{step}</span>
        {title}
        {badge && <span className="ml-auto">{badge}</span>}
      </h2>
      <div className="flex flex-1 flex-col gap-3">{children}</div>
    </section>
  );
}
