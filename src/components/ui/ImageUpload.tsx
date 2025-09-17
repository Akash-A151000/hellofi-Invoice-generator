// components/ui/ImageUpload.tsx
import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  label: string;
  type: "logo" | "signature";
  onImageSelect?: (file: File) => void;
  className?: string;
}

export function ImageUpload({
  label,
  type,
  onImageSelect,
  className,
}: ImageUploadProps) {
  const inputId = useId();
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && onImageSelect) {
      onImageSelect(file);
    }
  };

  const icon = type === "logo" ? "👤" : "✍️";
  const typeText = type === "logo" ? "logo" : "signature";

  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-gray-700"
      >
        {label}
      </label>
      <div className="relative">
        <input
          type="file"
          accept="image/*"
          id={inputId}
          aria-label={label}
          title={`${label} ${typeText} upload`}
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 lg:p-8 text-center hover:border-gray-400 transition-colors cursor-pointer">
          <div className="text-gray-400 mb-2 text-2xl lg:text-3xl">{icon}</div>
          <p className="text-xs lg:text-sm text-gray-500">
            Select Image From Assets
          </p>
          <p className="text-xs text-gray-400">Type: {typeText}</p>
        </div>
      </div>
    </div>
  );
}
