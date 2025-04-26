import React from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface GradientButtonProps extends ButtonProps {
  gradientFrom?: string;
  gradientTo?: string;
  className?: string;
}

export function GradientButton({
  gradientFrom = "from-primary-600",
  gradientTo = "to-primary-800",
  className,
  children,
  ...props
}: GradientButtonProps) {
  return (
    <Button
      className={cn(
        "bg-gradient-to-r border-0 text-white shadow-md hover:shadow-lg transition-all",
        gradientFrom,
        gradientTo,
        className
      )}
      {...props}
    >
      {children}
    </Button>
  );
}