import { forwardRef } from "react";
import clsx from "clsx";
import "./FilterPill.css";

/**
 * FilterPill component - Filter button / navigation tab
 *
 * @param {boolean} active - whether this pill is currently selected
 * @param {string} label - text content
 * @param {number|string} count - optional count shown after label (e.g. "All · 5")
 * @param {string} className
 * @param {function} onClick
 */
const FilterPill = forwardRef(function FilterPill(
  {
    active = false,
    label,
    count,
    className,
    onClick,
    children,
    type = "button",
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      aria-pressed={active}
      className={clsx("fpill_base", active && "fpill_active", className)}
      {...props}
    >
      {children || (
        <>
          {label}
          {count != null && <span className='fpill_count'> · {count}</span>}
        </>
      )}
    </button>
  );
});

export default FilterPill;
