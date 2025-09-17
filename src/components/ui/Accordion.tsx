// components/ui/Accordion.tsx
import React from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionProps {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  className?: string;
}

export function Accordion({
  title,
  isExpanded,
  onToggle,
  children,
  className,
}: AccordionProps) {
  return (
    <div className={cn("border border-gray-200 rounded-lg mb-4", className)}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-3 lg:p-4 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-gray-900 text-sm lg:text-base">
          {title}
        </span>
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 lg:h-5 lg:w-5 text-gray-500 shrink-0" />
        ) : (
          <ChevronRight className="h-4 w-4 lg:h-5 lg:w-5 text-gray-500 shrink-0" />
        )}
      </button>
      {isExpanded && (
        <div className="p-3 lg:p-4 border-t border-gray-200 bg-gray-50">
          {children}
        </div>
      )}
    </div>
  );
}
