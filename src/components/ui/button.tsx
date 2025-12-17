import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  `inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm 
   font-medium transition-all disabled:pointer-events-none disabled:opacity-50 
    [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-6 shrink-0 
     [&_svg]:shrink-0 outline-none `,
  {
    variants: {
      variant: {
        secondaryFilled: `bg-secondary-main text-white-main hover:cursor-pointer hover:bg-secondary-main/90 
        focus-visible:ring-secondary-main/20 dark:active:bg-secondary-main/80 disabled:bg-grey-200 
          disabled:text-grey-600 dark:focus-visible:ring-secondary-main/20 dark:bg-destructive/60`,
        outline: `border-[1.5px] border-primary-800 bg-transparent hover:bg-primary-50 hover:cursor-pointer text-primary-800
           focus:ring-[#D5D3E6] active:bg-primary-100 disabled:border-grey-200 disabled:text-grey-400 `,
        clear: `text-primary-800 hover:bg-primary-50 hover:cursor-pointer focus:ring-[#D5D3E6] active:bg-primary-100 
          disabled:text-grey-400 disabled:hover:bg-transparent `,
        outlineLight: `border-[1.5px] border-grey-300 bg-transparent hover:bg-grey-100 hover:cursor-pointer text-grey-800
           focus-visible:ring-1 focus-visible:ring-white/20  active:bg-grey-200 disabled:border-grey-500 disabled:text-grey-500 `,
        primaryFilled: `bg-primary-main text-white-main hover:cursor-pointer hover:bg-primary-800 
        focus-visible:ring-1 focus-visible:ring-white/20 dark:active:bg-primary-main/80 disabled:bg-grey-200 
          disabled:text-grey-600 `,
      },

      size: {
        gi: "h-[56px] min-w-[167px] rounded-xl px-6 py-4 ",
        lg: "h-[48px ] min-w-[152px] rounded-xl px-5 py-3.5  ",
        md: "h-[40px] min-w-[144px] rounded-xl px-4 py-3  ",
        sm: "h-[32px] min-w-[129px] rounded-xl px-3 py-2  ",
        ti: "h-[24px] min-w-[105px] rounded-xl px-2 py-1.5 text-[12px] ",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "secondaryFilled",
      size: "lg",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      dir="rtl"
      {...props}
    />
  );
}

export { Button, buttonVariants };
