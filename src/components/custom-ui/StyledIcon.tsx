"use client";

// reusable icon component to transform iconify to icon component

import { Icon as IconifyIcon } from "@iconify/react";

interface IconProps {
  icon: string; // Iconify icon name, e.g. "mdi:account"
  className?: string;
  width?: string | number;
  height?: string | number;
}

export const Icon = ({
  icon,
  className,
  width = 20,
  height = 20,
}: IconProps) => {
  return (
    <IconifyIcon
      icon={icon}
      className={className}
      width={width}
      height={height}
    />
  );
};
