import React from "react";

type IconButtonProps = {
  children: React.ReactNode;
  className?: string;
};

export default function IconButton({ children, className = "" }: IconButtonProps) {
  return (
    <div
      className={`w-11 h-11 rounded-full border border-gray-600 flex items-center justify-center transition ${className}`}
    >
      {children}
    </div>
  );
}