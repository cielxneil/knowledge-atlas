import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        rounded-xl
        border
        border-gray-200
        bg-white
        p-5
        shadow-sm
        transition
        duration-200
        hover:shadow-md
        ${className}
      `}
    >
      {children}
    </div>
  );
}

/*
Exemple :

<Card>
  <h2>Lion</h2>
  <p>Le roi de la savane</p>
</Card>
*/