// components/sidebar/SidebarHeader.tsx
import Link from "next/link";
import { BRAND_CONFIG } from "@/constants/navigation";

export function SidebarHeader() {
  return (
    <div className="flex h-16 items-center px-6 border-b border-gray-200">
      <Link href="/dashboard" className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white text-lg">
          {BRAND_CONFIG.logo}
        </div>
        <span className="text-lg font-semibold text-blue-600">
          {BRAND_CONFIG.name}
        </span>
      </Link>
    </div>
  );
}
