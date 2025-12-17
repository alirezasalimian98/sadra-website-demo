import React from "react";
import { Button } from "../ui";

type StyledButtonProps = {
  children?: React.ReactNode;
  className?: string;
  variant?:
    | "secondaryFilled"
    | "outline"
    | "clear"
    | "outlineLight"
    | "primaryFilled";
  size?: "gi" | "lg" | "md" | "sm" | "ti" | "icon" | "icon-sm" | "icon-lg";
  disabled?: boolean;

  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const CustomButton = ({
  children,
  className,
  variant,
  size,
  disabled = false,
  icon,
  iconPosition = "left",
  ...props
}: StyledButtonProps) => {
  const isIconOnly = !children && icon;

  const contentBaseClasses = "flex items-center justify-center gap-2 ";

  // 3. Render the icon and text based on iconPosition and children
  const content = (
    <div className={contentBaseClasses}>
      {/* Render icon on the right */}
      {icon && iconPosition === "right" && icon}
      {/* Render text content */}
      {children}
      {/* Render icon on the left */}
      {icon && iconPosition === "left" && icon}
    </div>
  );

  const finalClassName = `${className || ""} ${isIconOnly ? "p-3 w-[56px] min-w-fit" : ""}`;

  return (
    <Button
      className={finalClassName}
      variant={variant}
      size={size}
      disabled={disabled}
      dir="rtl"
      {...props}
    >
      {content}
    </Button>
  );
};

export default CustomButton;
