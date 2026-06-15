import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Emerald primary with a gold-lit hover lift
        default:
          "bg-emerald text-ivory shadow-soft hover:bg-emerald-deep hover:shadow-lift active:translate-y-px",
        // Gold accent CTA — used sparingly for the single most important action
        gold: "bg-gold-gradient text-ink shadow-gold hover:brightness-105 active:translate-y-px",
        outline:
          "border border-emerald/30 bg-transparent text-emerald hover:bg-emerald hover:text-ivory",
        ghost: "text-emerald hover:bg-emerald/10",
        whatsapp:
          "bg-[#25D366] text-white shadow-soft hover:bg-[#1ebe5a] active:translate-y-px",
        link: "text-emerald underline-offset-4 hover:underline",
        secondary:
          "bg-ivory text-emerald border border-emerald/15 hover:border-gold/60 shadow-soft",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 text-base h-[3.25rem]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
