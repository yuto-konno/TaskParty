import { forwardRef } from "react";
import clsx from "clsx";
import "./BoxButton.css";

/**
 * BoxButton component - Large rectangular selection card (XP size, Contrast)
 *
 * @param {boolean} selected - whether this box is currently selected
 * @param {boolean} disabled
 * @param {string} label - primary large text (e.g. "50")
 * @param {string} sublabel - secondary small text below (e.g. "Solid")
 * @param {string} className
 * @param {function} onClick
 * @param {React.ReactNode} children - override label/sublabel completely
 */
const BoxButton = forwardRef(function BoxButton(
  {
    selected = false,
    disabled = false,
    label,
    sublabel,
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
      disabled={disabled}
      onClick={onClick}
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

export default BoxButton;
