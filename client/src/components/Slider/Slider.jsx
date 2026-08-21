import { forwardRef } from "react";
import clsx from "clsx";
import "./Slider.css";
import PropTypes from "prop-types";

/**
 * Slider component - Range slider (e.g. Volume control)
 *
 * @param {number} value - current value (0–max)
 * @param {number} min - minimum value (default: 0)
 * @param {number} max - maximum value (default: 100)
 * @param {number} step - step increment (default: 1)
 * @param {string} label - accessible label
 * @param {string} unit - optional unit suffix (e.g. "%")
 * @param {boolean} showValue - show current value next to slider (default: true)
 * @param {string} className - applied to the wrapper
 * @param {function} onChange
 */
const Slider = forwardRef(function Slider(
  {
    value = 50,
    min = 0,
    max = 100,
    step = 1,
    label,
    unit = "%",
    showValue = true,
    className,
    disabled = false,
    id,
    ...props
  },
  ref,
) {
  const sliderId =
    id ||
    (label ? `slider-${label.toLowerCase().replace(/\s+/g, "-")}` : undefined);
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div
      className={clsx(
        "slider_wrapper",
        disabled && "slider_disabled",
        className,
      )}
    >
      {label && (
        <label htmlFor={sliderId} className='slider_label'>
          {label}
        </label>
      )}
      <div className='slider_controls'>
        <div className='slider_track_wrapper'>
          <input
            ref={ref}
            id={sliderId}
            type='range'
            min={min}
            max={max}
            step={step}
            value={value}
            disabled={disabled}
            className='slider_input'
            style={{
              background: `linear-gradient(to right, #f5c518 0%, #f5c518 ${pct}%, rgba(255,255,255,0.15) ${pct}%, rgba(255,255,255,0.15) 100%)`,
            }}
            {...props}
          />
        </div>
        {showValue && (
          <span className='slider_value'>
            {value}
            {unit}
          </span>
        )}
      </div>
    </div>
  );
});

Slider.propTypes = {
  value: PropTypes.number.isRequired,
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
  label: PropTypes.string,
  unit: PropTypes.string,
  showValue: PropTypes.bool,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  id: PropTypes.string,
};

export default Slider;
