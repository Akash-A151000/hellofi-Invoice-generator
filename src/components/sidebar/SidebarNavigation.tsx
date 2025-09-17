// components/sidebar/SidebarNavigation.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { SIDEBAR_ITEMS } from "@/constants/sidebar";

interface SidebarNavigationProps {
  onLinkClick?: () => void;
}

export function SidebarNavigation({ onLinkClick }: SidebarNavigationProps) {
  const pathname = usePathname();

  return (
    <div className="flex-1 px-4 py-6">
      {/* Navigation Section */}
      <div className="space-y-1 mb-8">
        <h3 className="px-2 text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
          Navigation
        </h3>
        {SIDEBAR_ITEMS.Navigation.map((item) => {
          const isActive =
            pathname === item.url || pathname.startsWith(item.url);

          return (
            <Link
              key={item.name}
              href={item.url}
              onClick={onLinkClick}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <span className="h-4 w-4 shrink-0 [&>svg]:h-4 [&>svg]:w-4">
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </div>

      {/* Create Section */}
      <div className="space-y-1">
        <h3 className="px-2 text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
          Create
        </h3>
        {SIDEBAR_ITEMS.Create.map((item) => {
          const isActive = pathname === item.url;

          return (
            <Link
              key={item.name}
              href={item.url}
              onClick={onLinkClick}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-blue-50 hover:text-blue-700 border border-gray-200"
              )}
            >
              <span className="h-4 w-4 shrink-0 [&>svg]:h-4 [&>svg]:w-4">
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
