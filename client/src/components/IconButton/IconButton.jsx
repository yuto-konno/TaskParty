import { forwardRef } from "react";
import clsx from "clsx";
import "./IconButton.css";

/**
 * IconButton component - Square/circle button containing only an icon
 *
 * @param {string} variant - 'default' | 'outlined' | 'ghost' (default: 'default')
 * @param {string} size - 'sm' | 'md' | 'lg' (default: 'md')
 * @param {string} shape - 'square' | 'circle' (default: 'square')
 * @param {boolean} disabled
 * @param {string} className
 * @param {React.ReactNode} children - icon content
 * @param {string} aria-label - required for accessibility
 */
const IconButton = forwardRef(function IconButton(
  {
    variant = "default",
    size = "md",
    shape = "square",
    disabled = false,
    className,
    children,
    type = "button",
    onClick,
    "aria-label": ariaLabel,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={clsx(
        "iconbtn_base",
        `iconbtn_${variant}`,
        `iconbtn_${size}`,
        `iconbtn_${shape}`,
        disabled && "iconbtn_disabled",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});

export default IconButton;
