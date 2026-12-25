/** Badge in the shadcn/ui style. */
const VARIANTS = {
  success: 'border-success/30 bg-success/15 text-success',
  destructive: 'border-danger/30 bg-danger/15 text-danger',
};

export function Badge({ variant, className = '', ...props }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${VARIANTS[variant]} ${className}`}
      {...props} />
  );
}
