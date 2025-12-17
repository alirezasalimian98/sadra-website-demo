"use client";
import React, { useContext, useEffect } from "react";
import { Toast } from "./Toast";
import { ToastContext } from "@/providers/toast/ToastProvider";

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useContext(ToastContext)!;

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes fillAnimation {
        from { width: 0%; }
        to { width: 100%; }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const reversedToasts = [...toasts].reverse();

  return (
    <div className="fixed bottom-4 right-4 flex flex-col items-end z-[99999]">
      {reversedToasts.map((t, index) => {
        const isNewest = index === reversedToasts.length - 1;
        return (
          <div
            key={t.id}
            style={{
              marginTop: index === 0 ? 0 : -20,
              filter: isNewest ? "none" : "blur(2px)",
              zIndex: 100 + index,
              transition: "all 0.3s ease",
            }}
          >
            <Toast toast={t} removeToast={removeToast} />
          </div>
        );
      })}
    </div>
  );
};
