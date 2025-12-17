"use client";

import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import { cn } from "@/lib/utils";

function Collapsible({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

function CollapsibleTrigger({
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>) {
  return (
    <CollapsiblePrimitive.CollapsibleTrigger
      data-slot="collapsible-trigger"
      {...props}
    />
  );
}

// function CollapsibleContent({
//   className,
//   ...props
// }: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) {
//   return (
//     // <CollapsiblePrimitive.CollapsibleContent
//     //   data-slot="collapsible-content"
//     //   className={cn(
//     //     "overflow-hidden",
//     //     // ========= ANIMATION ========= //
//     //     "data-[state=open]:animate-collapsible-open",
//     //     "data-[state=closed]:animate-collapsible-closed",
//     //     className
//     //   )}
//     //   {...props}
//     // />
//     <CollapsiblePrimitive.CollapsibleContent
//       className={cn(
//         "overflow-hidden",
//         "data-state-open:animate-collapsible-open",
//         "data-state-closed:animate-collapsible-closed",
//         className
//       )}
//       {...props}
//     />
//   );
// }
function CollapsibleContent({
  className,
  animate = true,
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent> & {
  animate?: boolean;
}) {
  return (
    <CollapsiblePrimitive.CollapsibleContent
      data-slot="collapsible-content"
      className={cn(
        animate &&
          "overflow-hidden transition-all data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down",
        className,
      )}
      {...props}
    />
  );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
