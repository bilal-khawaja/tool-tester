/** Scroll area in the shadcn/ui style, built on Radix. */
import * as ScrollAreaPrimitive from '@radix-ui/react-scroll-area';

function ScrollBar({ orientation }) {
  const direction = orientation === 'vertical' ? 'w-2.5' : 'h-2.5 flex-col';
  return (
    <ScrollAreaPrimitive.Scrollbar orientation={orientation} className={`flex touch-none select-none p-0.5 ${direction}`}>
      <ScrollAreaPrimitive.Thumb className="relative flex-1 rounded-full bg-muted/40" />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export function ScrollArea({ className = '', viewportClassName = '', children }) {
  return (
    <ScrollAreaPrimitive.Root className={`relative overflow-hidden ${className}`}>
      <ScrollAreaPrimitive.Viewport className={`size-full rounded-[inherit] ${viewportClassName}`}>
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar orientation="vertical" />
      <ScrollBar orientation="horizontal" />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}
