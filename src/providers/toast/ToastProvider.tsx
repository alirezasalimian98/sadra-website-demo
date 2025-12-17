"use client";
import type {
  ToastContextType,
  ToastFunctions,
  ToastItem,
  ToastType,
} from "@/types";
import React, { createContext, useCallback, useState } from "react";

export const ToastContext = createContext<ToastContextType | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const DEFAULT_DURATION = 4000;

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const createToast = useCallback(
    (type: ToastType, message: string, duration: number = DEFAULT_DURATION) => {
      const id = Date.now();
      const newToast = { id, type, message, duration };
      setToasts((prev) => [newToast, ...prev]);

      setTimeout(() => removeToast(id), duration);
    },
    [removeToast],
  );

  const toast: ToastFunctions = {
    success: (msg, duration) => createToast("success", msg, duration),
    error: (msg, duration) => createToast("error", msg, duration),
    info: (msg, duration) => createToast("info", msg, duration),
    warning: (msg, duration) => createToast("warning", msg, duration),
    loading: (msg) => createToast("loading", msg, 60000),
    dismiss: removeToast,
  };

  return (
    <ToastContext.Provider value={{ toasts, toast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
};
