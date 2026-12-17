import React, { forwardRef } from "react";

import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "icon";
};

const buttonVariants = {
  primary: "bg-accent text-ink-900",
  secondary: "bg-white/10 text-foreground",
  icon: "h-[1.25rem] w-[1.25rem] flex items-center justify-center text-foreground",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = "primary", className = "", ...rest }, ref) => {
    return (
      <button
        ref={ref}
        className={`px-4 py-2 rounded font-medium ${buttonVariants[variant]} ${className}`}
        {...rest}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button"; // necessário para evitar warning no DevTools

export default Button;
