// components/auth/AuthButton.tsx
"use client";

import React from "react";

interface AuthButtonProps {
  type: "submit" | "button";
  loading: boolean;
  loadingText: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export function AuthButton({
  type,
  loading,
  loadingText,
  children,
  onClick,
}: AuthButtonProps) {
  return (
    <button
      type={type}
      disabled={loading}
      onClick={onClick}
      className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
    >
      {loading ? loadingText : children}
    </button>
  );
}
