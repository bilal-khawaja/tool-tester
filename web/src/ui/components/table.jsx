/** Table parts in the shadcn/ui style. */
const part = (Tag, base) => function Part({ className = '', ...props }) {
  return <Tag className={`${base} ${className}`} {...props} />;
};

export const Table = part('table', 'w-full caption-bottom text-center text-sm');
export const TableCaption = part('caption', 'mt-3 text-sm text-muted');
export const TableHeader = part('thead', 'text-muted [&_tr]:border-b');
export const TableBody = part('tbody', '[&_tr:last-child]:border-0');
export const TableFooter = part('tfoot', 'border-t border-border font-medium');
export const TableRow = part('tr', 'border-border border-b align-top transition-colors hover:bg-default/40');
export const TableHead = part('th', 'h-10 px-2 text-center align-middle font-medium');
export const TableCell = part('td', 'p-2');
