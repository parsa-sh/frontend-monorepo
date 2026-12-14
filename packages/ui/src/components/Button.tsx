
// import React from "react";
import type { ButtonHTMLAttributes } from "react";
import "./Button.css";

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

export function Button({
  variant = "primary",
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={`ui-button ui-button--${variant} ${className ?? ""}`}
    >
      {children}
    </button>
  );
}
