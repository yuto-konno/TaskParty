import React, { forwardRef } from "react";
import PropTypes from 'prop-types';
import clsx from "clsx";
import "./Button.css";

/**
 * Button component - Primary, Secondary, Danger variants
 *
 * @param {string} variant - 'primary' | 'secondary' | 'danger' (default: 'primary')
 * @param {string} size - 'sm' | 'md' | 'lg' (default: 'md')
 * @param {boolean} disabled
 * @param {string} className
 * @param {React.ReactNode} children
 */
const Button = forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    disabled = false,
    className,
    children,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled}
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

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  disabled: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  props: PropTypes.object,
};

export default Button;
