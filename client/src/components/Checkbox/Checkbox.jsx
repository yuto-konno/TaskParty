import { forwardRef } from "react";
import clsx from "clsx";
import "./Checkbox.css";
import PropTypes from "prop-types";

/**
 * Checkbox component - Mark quest as done / select item
 *
 * @param {boolean} checked
 * @param {boolean} disabled
 * @param {string} label - accessible label (can be visually hidden)
 * @param {string} variant - 'default' | 'completed' (default: 'default')
 * @param {string} className - applied to the wrapper
 */
const Checkbox = forwardRef(function Checkbox(
  {
    checked = false,
    disabled = false,
    label,
    variant = "default",
    className,
    ...props
  },
  ref,
) {
  const checkboxId = `checkbox-${label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <label
      htmlFor={checkboxId}
      className={clsx(
        "chk_wrapper",
        checked && "chk_checked",
        variant === "completed" && "chk_completed",
        disabled && "chk_disabled",
        className,
      )}
    >
      <input
        ref={ref}
        id={checkboxId}
        type='checkbox'
        checked={checked}
        disabled={disabled}
        className='chk_input'
        {...props}
      />
      <span className='chk_box' aria-hidden='true'>
        {checked && (
          <svg
            className='chk_tick'
            viewBox='0 0 12 10'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M1 5L4.5 8.5L11 1'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        )}
      </span>
      {label && <span className='chk_label'>{label}</span>}
    </label>
  );
});

Checkbox.propTypes = {
  checked: PropTypes.bool,
  disabled: PropTypes.bool,
  label: PropTypes.string,
  variant: PropTypes.oneOf(["default", "completed"]),
  className: PropTypes.string,
};

export default Checkbox;
