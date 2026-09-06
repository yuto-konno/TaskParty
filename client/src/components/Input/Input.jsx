import { forwardRef } from "react";
import clsx from "clsx";
import "./Input.css";
import PropTypes from "prop-types";

/**
 * Input component - text, email, password, date
 *
 * @param {string} error - error message (renders error state)
 * @param {string} className - applied to the wrapper
 */
const Input = forwardRef(function Input({ error, className, ...props }, ref) {
  return (
    <input
      ref={ref}
      aria-invalid={!!error}
      className={clsx("input_field", error && "input_error", className)}
      {...props}
    />
  );
});

Input.propTypes = {
  error: PropTypes.string,
  className: PropTypes.string,
};

export default Input;
