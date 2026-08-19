import { forwardRef } from "react";
import clsx from "clsx";
import "./Toggle.css";

/**
 * Toggle component - On/Off switch
 *
 * @param {boolean} checked - current on/off state
 * @param {boolean} disabled
 * @param {string} label - accessible label (also shown as text)
 * @param {boolean} showLabel - show "On"/"Off" text inside the toggle (default: true)
 * @param {string} className - applied to the wrapper
 * @param {function} onChange
 */
const Toggle = forwardRef(function Toggle(
  {
    checked = false,
    disabled = false,
    label,
    showLabel = true,
    className,
    onChange,
    id,
    ...props
  },
  ref,
) {
  const toggleId =
    id ||
    (label ? `toggle-${label.toLowerCase().replace(/\s+/g, "-")}` : undefined);

  return (
    <label
      htmlFor={toggleId}
      className={clsx("tgl_wrapper", disabled && "tgl_disabled", className)}
    >
      {label && <span className='tgl_label_text'>{label}</span>}
      <div className={clsx("tgl_track", checked && "tgl_track_on")}>
        <input
          ref={ref}
          id={toggleId}
          type='checkbox'
          role='switch'
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          className='tgl_input'
          aria-checked={checked}
          {...props}
        />
        <span
          className={clsx("tgl_thumb", checked && "tgl_thumb_on")}
          aria-hidden='true'
        />
        {showLabel && (
          <span className='tgl_state_label' aria-hidden='true'>
            {checked ? "On" : "Off"}
          </span>
        )}
      </div>
    </label>
  );
});

export default Toggle;
