// components/ui/ViewModeSelector.tsx
import React from "react";
import { Eye } from "lucide-react";
import { cn } from "@/lib/utils";

type ViewMode = "form" | "preview" | "both";

interface ViewModeSelectorProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export function ViewModeSelector({
  viewMode,
  onViewModeChange,
}: ViewModeSelectorProps) {
  return (
    <>
      {/* Desktop View Mode Selector */}
      <div className="hidden lg:flex bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => onViewModeChange("form")}
          className={cn(
            "px-3 py-1 rounded text-sm font-medium transition-colors",
            viewMode === "form"
              ? "bg-white text-blue-600 shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          )}
        >
          Form
        </button>
        <button
          onClick={() => onViewModeChange("both")}
          className={cn(
            "px-3 py-1 rounded text-sm font-medium transition-colors",
            viewMode === "both"
              ? "bg-white text-blue-600 shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          )}
        >
          Both
        </button>
        <button
          onClick={() => onViewModeChange("preview")}
          className={cn(
            "px-3 py-1 rounded text-sm font-medium transition-colors",
            viewMode === "preview"
              ? "bg-white text-blue-600 shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          )}
        >
          <Eye className="h-4 w-4 inline mr-1" />
          Preview
        </button>
      </div>

      {/* Mobile View Toggle */}
      <div className="flex lg:hidden">
        <button
          onClick={() =>
            onViewModeChange(viewMode === "form" ? "preview" : "form")
          }
          className="flex items-center gap-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium transition-colors"
        >
          <Eye className="h-4 w-4" />
          {viewMode === "form" ? "Preview" : "Form"}
        </button>
      </div>
    </>
  );
}
