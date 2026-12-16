import * as React from "react";

export interface WordmarkProps {
  size?: "header" | "hero";
  className?: string;
}

export function Wordmark({ size = "header", className = "" }: WordmarkProps) {
  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className={`font-display ${size === "hero" ? "text-4xl sm:text-5xl lg:text-7xl" : "text-2xl"}`}>
        CoRE
      </span>
    </span>
  );
}
