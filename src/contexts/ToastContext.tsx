"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import ToastNotification from "@/components/ToastNotification";

interface Toast {
  id: number;
  type: "success" | "error" | "warning";
  message: string;
  duration?: number;
}

interface ToastContextType {
  addToast: (
    type: "success" | "error" | "warning",
    message: string,
    duration?: number
  ) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

interface ToastProviderProps {
  children: ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (
    type: "success" | "error" | "warning",
    message: string,
    duration = 5000
  ) => {
    const id = Date.now();
    setToasts((prevToasts) => [...prevToasts, { id, type, message, duration }]);
  };

  const removeToast = (id: number) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed top-4 right-4 z-50 flex flex-col space-y-2">
        {toasts.map((toast, index) => (
          <ToastNotification
            key={index}
            type={toast.type}
            message={toast.message}
            duration={toast.duration}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
};
