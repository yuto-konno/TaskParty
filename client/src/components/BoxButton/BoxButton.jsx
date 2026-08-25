import { forwardRef } from "react";
import clsx from "clsx";
import "./BoxButton.css";
import PropTypes from "prop-types";

/**
 * BoxButton component - Large rectangular selection card (XP size, Contrast)
 *
 * @param {boolean} selected - whether this box is currently selected
 * @param {boolean} disabled
 * @param {string} label - primary large text (e.g. "50")
 * @param {string} sublabel - secondary small text below (e.g. "Solid")
 * @param {string} className
 * @param {React.ReactNode} children - override label/sublabel completely
 */
const BoxButton = forwardRef(function BoxButton(
  {
    type = "button",
    selected = false,
    disabled = false,
    label,
    sublabel,
    className,
    children,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-pressed={selected}
      className={clsx(
        "boxbtn_base",
        selected && "boxbtn_selected",
        disabled && "boxbtn_disabled",
        className,
      )}
      {...props}
    >
      {children || (
        <>
          {label != null && <span className='boxbtn_label'>{label}</span>}
          {sublabel != null && (
            <span className='boxbtn_sublabel'>{sublabel}</span>
          )}
        </>
      )}
    </button>
  );
});

BoxButton.propTypes = {
  type: PropTypes.string,
  selected: PropTypes.bool,
  disabled: PropTypes.bool,
  label: PropTypes.string,
  sublabel: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node,
};  

export default BoxButton;
