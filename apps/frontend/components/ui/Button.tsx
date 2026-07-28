import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {

  const variants = {
    primary:
      "bg-red-600 hover:bg-red-700 text-white",

    secondary:
      "bg-zinc-800 hover:bg-zinc-700 text-white",

    danger:
      "bg-red-700 hover:bg-red-800 text-white",
  }; 

  return (
    <button
      className={`
        px-4
        py-2
        rounded-lg
        font-medium
        transition
        duration-200
        cursor-pointer
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}