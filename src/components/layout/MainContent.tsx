// components/layout/MainContent.tsx
interface MainContentProps {
  children: React.ReactNode;
}

export function MainContent({ children }: MainContentProps) {
  return (
    <main className="flex-1 overflow-auto bg-gray-50 lg:ml-0">
      <div className="h-full p-4 pt-16 lg:p-6 lg:pt-6">
        <div className="h-full rounded-lg bg-white border border-gray-200 shadow-sm">
          {children}
        </div>
      </div>
    </main>
  );
}
