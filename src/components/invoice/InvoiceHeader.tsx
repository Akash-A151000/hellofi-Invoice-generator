// components/invoice/InvoiceHeader.tsx
import React from "react";
import { Download } from "lucide-react";
import { ViewModeSelector } from "@/components/ui/ViewModeSelector";

type ViewMode = "form" | "preview" | "both";

interface InvoiceHeaderProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onDownload: () => void;
}

export function InvoiceHeader({
  viewMode,
  onViewModeChange,
  onDownload,
}: InvoiceHeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-4 lg:px-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <span className="text-blue-600 text-lg">📄</span>
          </div>
          <h1 className="text-lg lg:text-xl font-semibold text-gray-900">
            Create Invoice
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <ViewModeSelector
            viewMode={viewMode}
            onViewModeChange={onViewModeChange}
          />

          <button
            onClick={onDownload}
            className="flex items-center gap-2 px-3 lg:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm lg:text-base"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Download</span>
          </button>
        </div>
      </div>
    </div>
  );
}
