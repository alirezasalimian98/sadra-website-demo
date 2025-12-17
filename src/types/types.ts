// Defines the structure of a single toast object
export type ToastType = "success" | "error" | "info" | "warning" | "loading";

export interface ToastItem {
  id: number;
  type: ToastType;
  message: string;
  duration: number;
}

// Defines the shape of the toast functions exposed by the hook
export interface ToastFunctions {
  success: (message: string, duration?: number) => void;
  error: (message: string, duration?: number) => void;
  info: (message: string, duration?: number) => void;
  warning: (message: string, duration?: number) => void;
  loading: (message: string) => void;
  dismiss: (id: number) => void;
}

// Defines the shape of the entire context value
export interface ToastContextType {
  toasts: ToastItem[];
  toast: ToastFunctions;
  removeToast: (id: number) => void;
}
