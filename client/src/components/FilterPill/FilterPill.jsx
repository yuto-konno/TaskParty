import { forwardRef } from "react";
import clsx from "clsx";
import "./FilterPill.css";
import PropTypes from "prop-types";

/**
 * FilterPill component - Filter button / navigation tab
 *
 * @param {boolean} active - whether this pill is currently selected
 * @param {string} label - text content
 * @param {number|string} count - optional count shown after label (e.g. "All · 5")
 * @param {string} className
 */
const FilterPill = forwardRef(function FilterPill(
  { active = false, label, count, className, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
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

FilterPill.propTypes = {
  active: PropTypes.bool,
  label: PropTypes.string,
  count: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  className: PropTypes.string,
  children: PropTypes.node,
};

export default FilterPill;
