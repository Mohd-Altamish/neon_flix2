import { cn } from "@/lib/utils";
import React from "react";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <h1 className={cn("font-headline font-bold text-glow tracking-tighter", className)}>
      NeonFlix
    </h1>
  );
}
