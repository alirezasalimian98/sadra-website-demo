"use client";
import React from "react";
import { Icon } from "@iconify/react";
import type { ToastItem } from "@/types/types";

interface ToastProps {
  toast: ToastItem;
  removeToast: (id: number) => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, removeToast }) => {
  let borderColor = "";
  let textColor = "";
  let iconColor = "";
  let fillColor = "";
  let IconComponent: React.JSX.Element;

  switch (toast.type) {
    case "success":
      borderColor = "border-green-500";
      textColor = "text-green-600";
      iconColor = "text-green-500";
      fillColor = "bg-green-500/20";
      IconComponent = <Icon icon="mdi:tick-circle" width="26" height="26" />;
      break;
    case "error":
      borderColor = "border-red-500";
      textColor = "text-red-600";
      iconColor = "text-red-500";
      fillColor = "bg-red-500/20";
      IconComponent = <Icon icon="si:error-fill" width="26" height="26" />;
      break;
    case "warning":
      borderColor = "border-yellow-500";
      textColor = "text-yellow-600";
      iconColor = "text-yellow-500";
      fillColor = "bg-yellow-500/20";
      IconComponent = (
        <Icon icon="ix:warning-hexagon-filled" width="26" height="26" />
      );
      break;
    case "info":
    default:
      borderColor = "border-blue-500";
      textColor = "text-blue-600";
      iconColor = "text-blue-500";
      fillColor = "bg-blue-500/20";
      IconComponent = (
        <Icon icon="material-symbols:info" width="26" height="26" />
      );
      break;
  }

  const fillStyle: React.CSSProperties = {
    animationDuration: `${toast.duration}ms`,
    animationName: "fillAnimation",
    animationPlayState: "running",
  };

  return (
    <div
      className={`relative flex items-center justify-between w-full max-w-sm bg-white-main border shadow-md rounded-xl overflow-hidden py-3 px-4 ${borderColor}`}
    >
      <div className={`absolute inset-0 ${fillColor}`} style={fillStyle} />

      <button
        onClick={() => removeToast(toast.id)}
        className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800"
      >
        <Icon icon="material-symbols:close-rounded" width="16" height="16" />
      </button>

      <div className={`flex-1 pr-10 pl-6 text-sm font-medium ${textColor}`}>
        {toast.message}
      </div>

      <div className={`absolute right-4 top-1/2 -translate-y-1/2 ${iconColor}`}>
        {IconComponent}
      </div>
    </div>
  );
};
