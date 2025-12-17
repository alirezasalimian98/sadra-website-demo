import { ToastContext } from "@/providers/toast/ToastProvider";
import type { ToastFunctions } from "@/types/types";
import { useContext } from "react";

export const useToast = (): ToastFunctions => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx.toast;
};
