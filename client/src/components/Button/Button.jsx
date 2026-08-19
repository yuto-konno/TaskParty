import { forwardRef } from "react";
import clsx from "clsx";
import "./Button.css";

/**
 * Button component - Primary, Secondary, Danger variants
 *
 * @param {string} variant - 'primary' | 'secondary' | 'danger' (default: 'primary')
 * @param {string} size - 'sm' | 'md' | 'lg' (default: 'md')
 * @param {boolean} disabled
 * @param {string} className
 * @param {function} onClick
 * @param {React.ReactNode} children
 */
const Button = forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    disabled = false,
    className,
    children,
    type = "button",
    onClick,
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
      className={clsx(
        "btn_base",
        `btn_${variant}`,
        `btn_${size}`,
        disabled && "btn_disabled",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
