import { forwardRef } from "react";
import clsx from "clsx";
import "./ProgressBar.css";
import PropTypes from "prop-types";

/**
 * ProgressBar component - Horizontal bar showing XP / level progress
 *
 * @param {number} value - current value (0–max)
 * @param {number} max - max value (default: 100)
 * @param {string} variant - 'xp' | 'archive' (default: 'xp')
 * @param {boolean} showLabels - show min/max labels below the bar
 * @param {string} minLabel - left label text
 * @param {string} maxLabel - right label text
 * @param {string} className
 */
const ProgressBar = forwardRef(function ProgressBar(
  {
    value = 0,
    max = 100,
    variant = "xp",
    showLabels = false,
    minLabel,
    maxLabel,
    className,
    ...props
  },
  ref,
) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div ref={ref} className={clsx("pbar_wrapper", className)} {...props}>
      <div
        className={clsx("pbar_track", `pbar_track_${variant}`)}
        role='progressbar'
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={clsx("pbar_fill", `pbar_fill_${variant}`)}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabels && (
        <div className='pbar_labels'>
          <span className='pbar_label_min'>{minLabel ?? value}</span>
          <span className='pbar_label_max'>{maxLabel ?? max}</span>
        </div>
      )}
    </div>
  );
});

ProgressBar.propTypes = {
  value: PropTypes.number.isRequired,
  max: PropTypes.number,
  variant: PropTypes.oneOf(["xp", "archive"]),
  showLabels: PropTypes.bool,
  minLabel: PropTypes.string,
  maxLabel: PropTypes.string,
  className: PropTypes.string,
};

export default ProgressBar;
