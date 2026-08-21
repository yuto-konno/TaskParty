import { forwardRef } from "react";
import clsx from "clsx";
import "./Input.css";
import PropTypes from "prop-types";

/**
 * Input component - text, email, password, date
 *
 * @param {string} label - visible label above the input
 * @param {string} hint - helper text below the label
 * @param {string} error - error message (renders error state)
 * @param {boolean} disabled
 * @param {string} className - applied to the wrapper
 * @param {string} inputClassName - applied directly to the <input>
 */
const Input = forwardRef(function Input(
  {
    label,
    hint,
    error,
    disabled = false,
    className,
    inputClassName,
    id,
    ...props
  },
  ref,
) {
  const inputId =
    id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div
      className={clsx("input_wrapper", disabled && "input_disabled", className)}
    >
      {label && (
        <label htmlFor={inputId} className='input_label'>
          {label}
        </label>
      )}
      {hint && <span className='input_hint'>{hint}</span>}
      <input
        ref={ref}
        id={inputId}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={clsx("input_field", error && "input_error", inputClassName)}
        {...props}
      />
      {error && (
        <span id={`${inputId}-error`} className='input_error_msg' role='alert'>
          <span className='input_error_icon' aria-hidden='true'>
            !
          </span>
          {error}
        </span>
      )}
    </div>
  );
});

Input.propTypes = {
  type: PropTypes.oneOf(["text", "email", "password", "date"]),
  label: PropTypes.string,
  hint: PropTypes.string,
  error: PropTypes.string,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  inputClassName: PropTypes.string,
  id: PropTypes.string,
};

export default Input;
