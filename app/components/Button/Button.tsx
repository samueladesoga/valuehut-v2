import React from "react";
import Link from "next/link";

type Size = "small" | "medium" | "large";
type Rounded = "sm" | "md" | "lg" | "full";

interface StyleProps {
  className?: string;
  bgColor?: string;
  textColor?: string;
  border?: boolean;
  size?: Size;
  rounded?: Rounded;
}

interface ButtonProps extends StyleProps {
  children: React.ReactNode;
  buttonRef?: React.RefObject<HTMLButtonElement>;
  icon?: React.ReactNode;
  btnText?: string | React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  /** Defaults to "button" so a Button never submits a form by accident. */
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
}

interface ButtonLinkProps extends StyleProps {
  children: React.ReactNode;
  href: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  /** Opens in a new tab, with rel="noopener noreferrer". */
  external?: boolean;
  "aria-label"?: string;
}

const sizeClasses: Record<Size, string> = {
  small: "py-2 px-5 text-sm ",
  medium: "py-3 px-6 text-base ",
  large: "py-4 px-[25px] text-lg",
};

const roundedClasses: Record<Rounded, string> = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

// Shared by <Button> and <ButtonLink> so a link styled as a button looks the same.
export const buttonClassName = ({
  className = "",
  bgColor = "",
  textColor = "",
  border = false,
  size = "medium",
  rounded = "md",
}: StyleProps) =>
  `flex items-center gap-2 justify-center ${bgColor} ${textColor} ${
    border ? "border border-fill-neutral-strong" : ""
  } ${sizeClasses[size]} ${roundedClasses[rounded]} ${className} font-medium transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05668D] focus-visible:ring-offset-2`;

const Button: React.FC<ButtonProps> = ({
  children,
  buttonRef,
  icon,
  onClick,
  disabled = false,
  type = "button",
  "aria-label": ariaLabel,
  ...style
}) => {
  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <button
      ref={buttonRef}
      type={type}
      aria-label={ariaLabel}
      onClick={disabled ? undefined : onClick}
      className={`${buttonClassName(style)} ${disabledClasses}`}
      disabled={disabled}
    >
      {children}
      {icon && <span aria-hidden="true">{icon}</span>}
    </button>
  );
};

/** A link that looks like a Button. Use it for navigation instead of Button + router.push. */
export const ButtonLink: React.FC<ButtonLinkProps> = ({
  children,
  href,
  icon,
  onClick,
  external = false,
  "aria-label": ariaLabel,
  ...style
}) => (
  <Link
    href={href}
    onClick={onClick}
    aria-label={ariaLabel}
    // A <button> shrinks to fit its label; a flex <a> would stretch, so size it the same way.
    className={`${buttonClassName(style)} ${/\bw-/.test(style.className ?? "") ? "" : "w-fit"}`}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
  >
    {children}
    {icon && <span aria-hidden="true">{icon}</span>}
  </Link>
);

export default Button;
