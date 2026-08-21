import { forwardRef } from "react";
import clsx from "clsx";
import "./PieChart.css";
import PropTypes from "prop-types";

/**
 * PieChart component - Donut chart showing contribution percentage
 *
 * @param {number} percentage - 0 to 100
 * @param {string} centerLabel - text shown in the center (default: percentage + '%')
 * @param {string} centerSublabel - small text below center label (default: 'YOU')
 * @param {number} size - diameter in px (default: 160)
 * @param {number} thickness - stroke width (default: 28)
 * @param {string} className
 */
const PieChart = forwardRef(function PieChart(
  {
    percentage = 0,
    centerLabel,
    centerSublabel = "YOU",
    size = 160,
    thickness = 28,
    className,
    ...props
  },
  ref,
) {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const youOffset = circumference * (1 - percentage / 100);
  const avgPct = 20;
  const avgOffset = circumference * (1 - avgPct / 100);
  const cx = size / 2;
  const cy = size / 2;

  return (
    <div
      ref={ref}
      className={clsx("pie_wrapper", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-label={`Contribution: ${percentage}%`}
        role='img'
      >
        {/* Background track */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill='none'
          className='pie_track'
          strokeWidth={thickness}
        />
        {/* Average / others slice (teal/accent) */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill='none'
          className='pie_slice_avg'
          strokeWidth={thickness}
          strokeDasharray={circumference}
          strokeDashoffset={avgOffset}
          strokeLinecap='round'
          transform={`rotate(-90 ${cx} ${cy})`}
        />
        {/* Your slice (yellow) */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill='none'
          className='pie_slice_you'
          strokeWidth={thickness}
          strokeDasharray={circumference}
          strokeDashoffset={youOffset}
          strokeLinecap='round'
          transform={`rotate(-90 ${cx} ${cy})`}
        />
      </svg>

      <div className='pie_center'>
        <span className='pie_pct'>{centerLabel ?? `${percentage}%`}</span>
        <span className='pie_sublabel'>{centerSublabel}</span>
      </div>
    </div>
  );
});

PieChart.propTypes = {
  percentage: PropTypes.number,
  centerLabel: PropTypes.string,
  centerSublabel: PropTypes.string,
  size: PropTypes.number,
  thickness: PropTypes.number,
  className: PropTypes.string,
};

export default PieChart;
