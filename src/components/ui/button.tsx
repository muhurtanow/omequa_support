import * as React from "react";

import { CircularProgress } from "@mui/material";

type ButtonProps = {
  variant?: "default" | "icon" | "outline" | "white-contained";
  children?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  loading?: boolean;
  type?: "submit" | "reset" | "button" | undefined;
  size ?: any
};

const Button: React.FC<ButtonProps> = ({
  variant = "default",
  children,
  onClick,
  disabled,
  className,
  loading,
  type,
  size = 24,
  ...props
}) => {
  const buttonClassNames = `
    flex items-center justify-center gap-2 px-12 py-1 inter h-[40px] font-semibold text-sm w-full transition duration-300 select-none
    ${variant === "default" ? "rounded-lg border border-primary bg-primary hover:bg-[#6366F1] text-white" : ""}
    ${variant === "outline" ? "bg-transparent !text-secondary hover:!bg-secondary/5 border border-secondary rounded-lg" : ""}
    ${disabled ? "opacity-50 pointer-events-none cursor-not-allowed" : "cursor-pointer"}
    ${className ?? className}
  `;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={buttonClassNames}
      {...props}
    >
      {loading ? (
        <CircularProgress size={size} color="inherit" />
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
