"use client";

import Link from "next/link";
import React from "react";

interface AuthLinkProps {
  href: string;
  children: React.ReactNode;
}

export function AuthLink({ href, children }: AuthLinkProps) {
  return (
    <div className="text-center">
      <Link href={href} className="text-blue-600 hover:text-blue-500 text-sm">
        {children}
      </Link>
    </div>
  );
}
