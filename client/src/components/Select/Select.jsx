import { forwardRef } from "react";
import clsx from "clsx";
import "./Select.css";
import PropTypes from "prop-types";

/**
 * Select component - Dropdown for selecting a value
 *
 * @param {string} label - visible label above the select
 * @param {string} hint - helper text below the label
 * @param {string} error - error message (renders error state)
 * @param {Array<{value: string, label: string}>} options - list of options
 * @param {boolean} disabled
 * @param {string} className - applied to the wrapper
 * @param {string} selectClassName - applied directly to <select>
 * @param {string} placeholder - first disabled option shown as placeholder
 */
const Select = forwardRef(function Select(
  {
    label,
    hint,
    error,
    options = [],
    disabled = false,
    className,
    selectClassName,
    placeholder,
    id,
    ...props
  },
  ref,
) {
  const selectId =
    id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div
      className={clsx(
        "select_wrapper",
        disabled && "select_disabled",
        className,
      )}
    >
      {label && (
        <label htmlFor={selectId} className='select_label'>
          {label}
        </label>
      )}
      {hint && <span className='select_hint'>{hint}</span>}
      <div className='select_control'>
        <select
          ref={ref}
          id={selectId}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? `${selectId}-error` : undefined}
          className={clsx(
            "select_field",
            error && "select_error",
            selectClassName,
          )}
          {...props}
        >
          {placeholder && (
            <option value='' disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className='select_chevron' aria-hidden='true'>
          &#8964;
        </span>
      </div>
      {error && (
        <span
          id={`${selectId}-error`}
          className='select_error_msg'
          role='alert'
        >
          {error}
        </span>
      )}
    </div>
  );
});

Select.propTypes = {
  label: PropTypes.string,
  hint: PropTypes.string,
  error: PropTypes.string,
  options: PropTypes.array,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  selectClassName: PropTypes.string,
  placeholder: PropTypes.string,
  id: PropTypes.string,
};

export default Select;
